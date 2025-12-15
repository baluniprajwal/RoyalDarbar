import React, { useRef, useMemo, useLayoutEffect, Component, ReactNode, useState } from 'react';
import { useScroll, useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import bottleModelUrl from './3dModel/Untitled.glb';

// --- 1. CANVAS LABEL TEXTURE (recreates the target graphic) ---
const useLabelTexture = () => {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.clearRect(0, 0, 1024, 1024);
      const centerX = 512;

      // Top framed text
      const boxY = 250;
      ctx.strokeStyle = '#1A1818';
      ctx.lineWidth = 3;
      ctx.strokeRect(centerX - 120, boxY, 240, 40);
      ctx.font = 'bold 20px "Oswald", sans-serif';
      ctx.fillStyle = '#1A1818';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('EST. JAIPUR 1924', centerX, boxY + 22);

      // Main title
      ctx.font = '400 190px "Anton", sans-serif';
      ctx.fillStyle = '#1A1818';
      const titleY = 430;
      ctx.fillText('ROYAL', centerX, titleY);
      ctx.fillStyle = '#C84C21';
      ctx.fillText('DARBAR', centerX, titleY + 160);

      // Underline
      ctx.fillStyle = '#1A1818';
      ctx.fillRect(centerX - 100, titleY + 190, 200, 6);

      // Quote
      ctx.font = 'italic 32px "Playfair Display", serif';
      ctx.fillStyle = '#1A1818';
      ctx.fillText('"The Maharaja\'s choice for a', centerX, titleY + 250);
      ctx.fillText('sparkling refreshment."', centerX, titleY + 290);

      // Stamp
      ctx.save();
      ctx.translate(centerX + 150, titleY + 400);
      ctx.rotate(-0.15);
      ctx.beginPath();
      ctx.arc(0, 0, 70, 0, Math.PI * 2);
      ctx.strokeStyle = '#1A1818';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.font = 'bold 50px "Anton", sans-serif';
      ctx.fillStyle = '#1A1818';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('RD', 0, 2);
      ctx.font = '10px "Oswald", sans-serif';
      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.rotate((i / 12) * Math.PI * 2);
        ctx.fillText('•', 0, -54);
        ctx.restore();
      }
      ctx.restore();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }, []);
};

const BottleLabel: React.FC<{ radius: number; height: number; y: number }> = ({ radius, height, y }) => {
  const texture = useLabelTexture();

  return (
    <mesh position={[0, y, 0]} rotation={[0, -Math.PI / 2, 0]}>
      <cylinderGeometry args={[radius, radius, height, 64, 1, true, -1.6, 3.2]} />
      <meshStandardMaterial
        map={texture}
        transparent
        roughness={0.4}
        metalness={0}
        side={THREE.DoubleSide}
        polygonOffset
        polygonOffsetFactor={-1}
      />
    </mesh>
  );
};

// --- 1. SHARED ANIMATION LOGIC ---
const useBottleAnimation = (groupRef: React.RefObject<THREE.Group>) => {
  const scroll = useScroll();
  const { width } = useThree((state) => state.viewport);
  const isMobile = width < 5; // Responsive threshold for 3D Viewport

  // Interaction State
  const isDragging = useRef(false);
  const previousX = useRef(0);
  const rotationVelocity = useRef(0);
  const rotationOffset = useRef(0);
  // Reuse math objects to avoid per-frame allocations
  const currentPos = useMemo(() => new THREE.Vector3(), []);
  const currentRot = useMemo(() => new THREE.Euler(), []);

  // Static poses per viewport size
  const poses = useMemo(() => {
    const baseY = -1.3;
    return {
      initialPos: isMobile ? new THREE.Vector3(0, baseY - 0.8, 0) : new THREE.Vector3(0, baseY, 0),
      initialRot: new THREE.Euler(0, 0, 0.05),
      detailsPos: isMobile ? new THREE.Vector3(0, baseY + 1.3, -0.5) : new THREE.Vector3(1.2, baseY - 0.2, 0),
      detailsRot: new THREE.Euler(0.1, -0.8, 0.1),
      storyPos: isMobile ? new THREE.Vector3(0, baseY - 1.0, 0) : new THREE.Vector3(-1.2, baseY - 0.2, 0.5),
      storyRot: new THREE.Euler(0, 0.8, -0.1),
      shelfPos: isMobile ? new THREE.Vector3(0, baseY + 0.8, 0.5) : new THREE.Vector3(0, baseY, 0.5),
      shelfRot: new THREE.Euler(0, 0, 0),
      scale: isMobile ? 0.85 : 1,
    };
  }, [isMobile]);

  // Event Handlers
  const events = useMemo(() => ({
    onPointerDown: (e: any) => {
      e.stopPropagation();
      // @ts-ignore - r3f events have setPointerCapture
      e.target.setPointerCapture(e.pointerId);
      isDragging.current = true;
      previousX.current = e.clientX;
      document.body.style.cursor = 'grabbing';
    },
    onPointerUp: (e: any) => {
      e.stopPropagation();
      // @ts-ignore
      e.target.releasePointerCapture(e.pointerId);
      isDragging.current = false;
      document.body.style.cursor = 'grab';
    },
    onPointerMove: (e: any) => {
      if (isDragging.current) {
        e.stopPropagation();
        const delta = e.clientX - previousX.current;
        previousX.current = e.clientX;
        // Sensitivity - Reduced from 0.005 to 0.002
        rotationVelocity.current += delta * 0.002;
      }
    },
    onPointerOver: () => {
        document.body.style.cursor = 'grab';
    },
    onPointerOut: () => {
        if(!isDragging.current) document.body.style.cursor = 'auto';
    }
  }), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Floating animation strength
    const floatStrength = THREE.MathUtils.lerp(1, 0, scroll.range(0.8, 0.2));
    const floatY = Math.sin(time * 1.5) * 0.05 * floatStrength;
    const floatRotX = Math.cos(time * 1.2) * 0.02 * floatStrength;
    const floatRotZ = Math.sin(time * 1.0) * 0.02 * floatStrength;

    // Timeline Interpolation
    // Phase 1: Hero -> Details
    if (scroll.offset < 0.33) {
        const t = scroll.range(0, 0.33);
        const ease = t * t * (3 - 2 * t);
        currentPos.lerpVectors(poses.initialPos, poses.detailsPos, ease);
        currentRot.x = THREE.MathUtils.lerp(poses.initialRot.x, poses.detailsRot.x, ease);
        currentRot.y = THREE.MathUtils.lerp(poses.initialRot.y, poses.detailsRot.y, ease) + (time * 0.1);
        currentRot.z = THREE.MathUtils.lerp(poses.initialRot.z, poses.detailsRot.z, ease);
    } 
    // Phase 2: Details -> Story
    else if (scroll.offset < 0.66) {
        const t = scroll.range(0.33, 0.33);
        const ease = t * t * (3 - 2 * t);
        currentPos.lerpVectors(poses.detailsPos, poses.storyPos, ease);
        currentRot.x = THREE.MathUtils.lerp(poses.detailsRot.x, poses.storyRot.x, ease);
        currentRot.y = THREE.MathUtils.lerp(poses.detailsRot.y, poses.storyRot.y, ease) + (time * 0.1);
        currentRot.z = THREE.MathUtils.lerp(poses.detailsRot.z, poses.storyRot.z, ease);
    } 
    // Phase 3: Story -> Shelf
    else {
        const t = scroll.range(0.66, 0.34);
        const ease = t * t * (3 - 2 * t);
        currentPos.lerpVectors(poses.storyPos, poses.shelfPos, ease);
        currentRot.x = THREE.MathUtils.lerp(poses.storyRot.x, poses.shelfRot.x, ease);
        currentRot.y = THREE.MathUtils.lerp(poses.storyRot.y, poses.shelfRot.y, ease) + (time * 0.1); 
        currentRot.z = THREE.MathUtils.lerp(poses.storyRot.z, poses.shelfRot.z, ease);
    }

    // Apply Interactive Rotation Logic
    if (!isDragging.current) {
        rotationVelocity.current *= 0.95; // Friction
    }
    rotationOffset.current += rotationVelocity.current;

    groupRef.current.position.set(currentPos.x, currentPos.y + floatY, currentPos.z);
    
    // Auto-scale on mobile to prevent clipping
    groupRef.current.scale.setScalar(poses.scale);
    
    // Add rotationOffset.current to Y rotation
    groupRef.current.rotation.set(
        currentRot.x + floatRotX, 
        currentRot.y + rotationOffset.current, 
        currentRot.z + floatRotZ
    );
  });

  return events;
};

// --- 2. FALLBACK PROCEDURAL BOTTLE ---
const ProceduralBottle = () => {
  const ref = useRef<THREE.Group>(null);
  const events = useBottleAnimation(ref);

  const bottleGeometry = useMemo(() => {
    // Standardize points to roughly height 2.4
    const points = [];
    points.push(new THREE.Vector2(0, 0));
    points.push(new THREE.Vector2(0.32, 0));
    points.push(new THREE.Vector2(0.32, 1.4));
    const shoulderSteps = 8;
    for(let i=0; i<=shoulderSteps; i++){
        const t = i/shoulderSteps;
        const x = THREE.MathUtils.lerp(0.32, 0.12, t*t);
        const y = THREE.MathUtils.lerp(1.4, 1.9, t);
        points.push(new THREE.Vector2(x, y));
    }
    points.push(new THREE.Vector2(0.12, 2.3));
    points.push(new THREE.Vector2(0.14, 2.35));
    points.push(new THREE.Vector2(0.14, 2.4));
    points.push(new THREE.Vector2(0.11, 2.4));
    points.push(new THREE.Vector2(0, 2.4));
    return new THREE.LatheGeometry(points, 24);
  }, []);

  // Geometry is ~2.4 high. Target is ~2.8. Scale needed ~1.16. Slightly bumped for a bit more presence.
  const scale = 1.05;

  return (
    <group ref={ref} {...events}>
        <group scale={[scale, scale, scale]}>
            <mesh geometry={bottleGeometry} castShadow receiveShadow>
                <meshPhysicalMaterial color="#C9C1B3" transmission={0.6} thickness={2} roughness={0.15} metalness={0.1} ior={1.45} clearcoat={0.8} />
            </mesh>
            {/* Liquid */}
            <mesh position={[0, 0.8, 0]}>
                <cylinderGeometry args={[0.29, 0.29, 1.5, 32]} />
                <meshStandardMaterial color="#220a00" roughness={0.2} />
            </mesh>
            {/* Label */}
            <BottleLabel radius={0.33} height={0.9} y={0.8} />
            {/* Decoration */}
            <mesh position={[0, 0.8, 0.33]}>
                <planeGeometry args={[0.4, 0.5]} />
                <meshStandardMaterial color="#C84C21" />
            </mesh>
            {/* Cap */}
            <mesh position={[0, 2.41, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.05, 32]} />
                <meshStandardMaterial color="#C9C1B3" roughness={0.4} metalness={0.8} />
                <meshStandardMaterial color="#C9C1B3" roughness={0.4} metalness={0.8} />
            </mesh>
        </group>
    </group>
  );
};

// --- 3. GLB MODEL LOADER ---
const GLBModel = () => {
  const ref = useRef<THREE.Group>(null);
  const normalizedRef = useRef<THREE.Group>(null);
  const gltf = useGLTF(bottleModelUrl);
  const { scene } = gltf;
  const [labelProps, setLabelProps] = useState({ radius: 0.33, height: 0.9, y: 0.8 });
  
  // Clone scene to avoid mutation issues across remounts
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  
  const events = useBottleAnimation(ref);

  useLayoutEffect(() => {
    console.log('GLTF scene:', gltf.scene);

    clonedScene.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          // Warm off-white body to match the reference render
          const bodyColor = new THREE.Color('#d2c196');
          child.material.color = bodyColor.clone();
          child.material.emissive = bodyColor.clone();
          child.material.emissiveIntensity = 0.05;
          child.material.roughness = 0.8;
          child.material.metalness = 0.02;
          child.material.envMapIntensity = 0.6;
          child.material.needsUpdate = true;
        }
      }
    });
    
    // Normalize: compute bounds only from meshes (ignore cameras/lights) and fit to a target height
    const meshBounds = () => {
      const aggregate = new THREE.Box3();
      const temp = new THREE.Box3();
      let hasMesh = false;

      clonedScene.traverse((child: any) => {
        if (child.isMesh && child.geometry) {
          child.updateWorldMatrix(true, false);
          if (!child.geometry.boundingBox) {
            child.geometry.computeBoundingBox();
          }
          if (child.geometry.boundingBox) {
            temp.copy(child.geometry.boundingBox);
            temp.applyMatrix4(child.matrixWorld);
            if (!hasMesh) {
              aggregate.copy(temp);
            } else {
              aggregate.union(temp);
            }
            hasMesh = true;
          }
        }
      });

      return hasMesh ? aggregate : null;
    };

    const box = meshBounds();
    const targetHeight = 15; // larger silhouette while keeping the frame comfortable

    if (box && normalizedRef.current) {
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      // Scale to target height without the previous 3x boost
      const base = size.y > 0 ? targetHeight / size.y : 1;
      const scaleFactor = THREE.MathUtils.clamp(base, 0.1, 14);
      normalizedRef.current.scale.setScalar(scaleFactor);

      // Move so the model sits on y=0 and is centered in X/Z (after scale)
      const baseOffsetY = -box.min.y * scaleFactor;
      normalizedRef.current.position.set(
        -center.x * scaleFactor,
        baseOffsetY,
        -center.z * scaleFactor
      );

      // Derive label dimensions from the bottle bounds
      const radius = (size.x / 2) * 1.05;
      const height = size.y * 0.55;
      const y = box.min.y + size.y * 0.46;
      setLabelProps({ radius, height, y });
    }
  }, [clonedScene]);

  return (
    <group ref={ref} {...events}>
       <group ref={normalizedRef}>
         <primitive object={clonedScene} />
         <BottleLabel radius={labelProps.radius} height={labelProps.height} y={labelProps.y} />
       </group>
    </group>
  );
};

// --- 4. ERROR BOUNDARY ---
interface ErrorBoundaryProps {
  children?: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: any): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: any) {
    console.warn("Error loading 3D model (bottle.glb missing?), falling back to procedural bottle.", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// --- 5. MAIN COMPONENT ---
export const BeerBottle: React.FC = () => {
  return (
    <ErrorBoundary fallback={<ProceduralBottle />}>
      <React.Suspense fallback={<ProceduralBottle />}>
        <GLBModel />
      </React.Suspense>
    </ErrorBoundary>
  );
};

// Preload the model to prevent stutter when it first loads
useGLTF.preload(bottleModelUrl);
