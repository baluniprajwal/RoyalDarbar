import React, { useRef, useMemo, useLayoutEffect, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Html, useScroll } from '@react-three/drei';
import { BeerBottle } from './BeerBottle';
import { useActiveSection } from './useActiveSection';
import * as THREE from 'three';

const DustParticles = () => {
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

const HeroText: React.FC<{ visible: boolean }> = ({ visible }) => {
    return (
        <group position={[0, 0, -2]}>
             <Html 
                transform 
                occlude="blending"
                pointerEvents="none"
                zIndexRange={[0, 0]}
                style={{
                  width: '100vw',
                  height: '100vh',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  userSelect: 'none',
                }}
             >
                <div className={`heroText ${visible ? 'show' : 'hide'} flex flex-col items-center justify-center w-full`}>
                    <h1 className="font-display font-black text-[12vw] md:text-[8vw] leading-[0.85] text-vintage-orange tracking-tighter text-center whitespace-nowrap">
                        ROYAL
                    </h1>
                    <h1 className="font-display font-black text-[12vw] md:text-[8vw] leading-[0.85] text-vintage-orange tracking-tighter text-center whitespace-nowrap">
                        DARBAR
                    </h1>
                </div>
             </Html>
        </group>
    );
};

export const Experience: React.FC = () => {
  const scroll = useScroll();
  const active = useActiveSection(4);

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
      <Environment preset="studio" environmentIntensity={0.8} />

      <DustParticles />

      {/* Parallax Hero Text */}
      <HeroText visible={active === 0} />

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
        frames={1}
      />
    </>
  );
};
