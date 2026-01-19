'use client';

import { useEffect } from 'react';
import * as THREE from 'three';

export const useSmoothMouseInteraction = (
  object3D?: THREE.Group<THREE.Object3DEventMap>,
  rotationRange: { x: number; y: number } = { x: 0.1, y: 0.1 },
  positionRange: { x: number; y: number; z: { min: number; max: number } } = {
    x: 10,
    y: 10,
    z: { min: -5, max: 5 },
  },
  canMove = true,
  lerpFactor = 0.1,
  alternate = false
) => {
  useEffect(() => {
    if (!object3D) return;

    // Variables para las posiciones y rotaciones actuales del modelo
    const targetRotation = new THREE.Vector2(0, 0);
    const currentRotation = new THREE.Vector2(0, 0);

    const targetPosition = new THREE.Vector3(0, 0, 0);
    const currentPosition = new THREE.Vector3(0, 0, 0);

    const handleMouseMove = (event: MouseEvent) => {
      if (!canMove) return;

      const posX = event.clientX / window.innerWidth;
      const posY = event.clientY / window.innerHeight;

      // Normalize Coordinates from -1 to 1 and apply alternative
      // const mouseX = posX * 2 - 1;
      const mouseX = (alternate ? posX * 0.25 : posX) * 2 - 1;
      const mouseY = posY * 2 - 1;

      // Calc rotations
      targetRotation.x = mouseY * (rotationRange.x * (alternate ? 1.5 : 1));
      targetRotation.y = mouseX * (rotationRange.y * (alternate ? 1.5 : 1));

      // Calc distance from mouse and center
      const distanceFromCenter = Math.sqrt(mouseX ** 2 + mouseY ** 2);
      const normalizedDistance = distanceFromCenter / Math.sqrt(2);

      // Calculate Z
      targetPosition.z = positionRange.z.min + normalizedDistance * (positionRange.z.max - positionRange.z.min);
    };

    const animate = () => {
      if (!canMove) return;

      // Interpolate rotations
      currentRotation.x += (targetRotation.x - currentRotation.x) * lerpFactor;
      currentRotation.y += (targetRotation.y - currentRotation.y) * lerpFactor;

      object3D.rotation.x = currentRotation.x;
      object3D.rotation.y = currentRotation.y;

      // Interpolate Z
      currentPosition.z += (targetPosition.z - currentPosition.z) * lerpFactor;

      object3D.position.z = currentPosition.z;

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [object3D, rotationRange, positionRange, canMove, lerpFactor, alternate]);
};
