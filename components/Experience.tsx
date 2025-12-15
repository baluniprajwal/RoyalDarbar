import React, { useRef, useMemo, useLayoutEffect, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, useScroll } from '@react-three/drei';
import { BeerBottle } from './BeerBottle';
import * as THREE from 'three';

const DustParticles: React.FC<{ paused?: boolean }> = ({ paused = false }) => {
    const mesh = useRef<THREE.InstancedMesh>(null);
    const count = 50;
    const dummy = useMemo(() => new THREE.Object3D(), []);

    useLayoutEffect(() => {
        if (mesh.current) {
            for (let i = 0; i < count; i++) {
                dummy.position.set(
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 5
                );
                dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
                dummy.updateMatrix();
                mesh.current.setMatrixAt(i, dummy.matrix);
            }
            mesh.current.instanceMatrix.needsUpdate = true;
        }
    }, [dummy]);

    useFrame((state) => {
        if (paused) return;
        if(mesh.current) {
            mesh.current.rotation.y = state.clock.getElapsedTime() * 0.02;
            mesh.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.2;
        }
    });

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            <planeGeometry args={[0.03, 0.03]} />
            <meshBasicMaterial color="#C84C21" transparent opacity={0.3} side={THREE.DoubleSide} />
        </instancedMesh>
    )
}

export const Experience: React.FC = () => {
  const scroll = useScroll();
  const [shadowsEnabled, setShadowsEnabled] = React.useState(true);
  const lastScrolling = useRef(false);

  // Ensure refresh always starts at the top of the scroll range for deterministic positions
  useEffect(() => {
    const el = scroll?.el;
    if (el) {
      el.scrollTop = 0;
      if (typeof el.scrollTo === 'function') {
        el.scrollTo(0, 0);
      }
    }
  }, [scroll]);

  useFrame(() => {
    const isScrolling = Math.abs(scroll.delta) > 0.001;
    if (isScrolling !== lastScrolling.current) {
      lastScrolling.current = isScrolling;
      React.startTransition(() => setShadowsEnabled(!isScrolling));
      document.documentElement.classList.toggle('is-scrolling', isScrolling);
    }
  });

  return (
    <>
      {/* Lighting Setup */}
      <ambientLight intensity={0.5} color="#FFF2DD" />
      <directionalLight 
        position={[5, 8, 5]} 
        intensity={1.6} 
        color="#ffffff" 
      />
      <directionalLight 
        position={[-5, 2, -5]} 
        intensity={0.9} 
        color="#ffd9b3" 
      />
      <Environment preset="studio" environmentIntensity={0.8} resolution={64} frames={1} />

      <DustParticles paused={!shadowsEnabled} />

      {/* The Bottle with internal animation logic */}
      <BeerBottle />

      {/* Grounding Shadow for the "Shelf" effect */}
      <ContactShadows 
        position={[0, -2.4, 0]} 
        opacity={0.5} 
        scale={10} 
        blur={2.5} 
        far={2} 
        color="#1A1818"
        frames={shadowsEnabled ? 1 : 0}
      />
    </>
  );
};
