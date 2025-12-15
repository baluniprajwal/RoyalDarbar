import * as THREE from 'three';
import React, { useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import labelUrl from './3dModel/bottlelabel.png';

interface BottleLabelProps {
  radius?: number;
  height?: number;
  y?: number;
  arc?: number;
  scale?: number;
}

export const BottleLabel: React.FC<BottleLabelProps> = ({
  radius = 0.325,
  height = 0.9,
  y = 0.8,
  arc = Math.PI * 1.1,
  scale = 1,
}) => {
  const texture = useTexture(labelUrl);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.needsUpdate = true;
  }, [texture]);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.95,
        metalness: 0,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        color: new THREE.Color('#fff7ea'),
        polygonOffset: true,
        polygonOffsetFactor: -2,
        side: THREE.DoubleSide,
      }),
    [texture]
  );

  return (
    <mesh position={[0, y * scale, 0]} rotation={[0, Math.PI, 0]} renderOrder={2}>
      <cylinderGeometry
        args={[
          (radius + 0.002) * scale,
          (radius + 0.002) * scale,
          height * scale,
          128,
          1,
          true,
          -arc / 2,
          arc,
        ]}
      />
      <primitive object={material} attach="material" />
    </mesh>
  );
};
