import { useEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_PATH = "/apple-iphone-17-pro/source/Apple iPhone 17 Pro 6_3''.glb";

interface PhoneModelProps {
  isMobile?: boolean;
  onLoaded?: () => void;
}

export function PhoneModel({ isMobile = false, onLoaded }: PhoneModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(MODEL_PATH);

  useEffect(() => {
    onLoaded?.();
  }, [scene, onLoaded]);

  // Clone full scene, calculate bounding box, and center at origin with proper upright scale
  const fullPhoneScene = useMemo(() => {
    if (!scene) return null;

    const cloned = scene.clone(true);
    cloned.updateMatrixWorld(true);

    // Compute bounding box of entire model
    const box = new THREE.Box3().setFromObject(cloned);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    // Scale so the model fits cleanly inside the pedestal with breathing room
    const maxDim = Math.max(size.x, size.y, size.z);
    const targetSize = isMobile ? 1.85 : 2.15;
    const scaleFactor = maxDim > 0 ? targetSize / maxDim : 1;

    cloned.scale.setScalar(scaleFactor);

    // Center geometry to local origin (accounting for applied scale)
    cloned.position.set(
      -center.x * scaleFactor,
      -center.y * scaleFactor,
      -center.z * scaleFactor
    );

    return cloned;
  }, [scene, isMobile]);

  if (!fullPhoneScene) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <primitive object={fullPhoneScene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
