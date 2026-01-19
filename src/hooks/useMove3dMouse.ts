'use client';

import { useEffect } from 'react';

import * as THREE from 'three';

export const useMouseInteraction = (
  object3D?: THREE.Group<THREE.Object3DEventMap>,
  rotationRange: { x: number; y: number } = { x: 0.1, y: 0.1 },
  positionRange: { x: number; y: number; z: { min: number; max: number } } = { x: 10, y: 10, z: { min: -10, max: 10 } },
  canMove = true
) => {
  useEffect(() => {
    if (!object3D) return;

    const handleMouseMove = (event: MouseEvent) => {
      if (!canMove) return;

      const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      const mouseY = (event.clientY / window.innerHeight) * 2 - 1;

      const targetRotationX = mouseY * rotationRange.x;
      const targetRotationY = mouseX * rotationRange.y;
      //   const targetPositionX = mouseX * positionRange.x;
      //   const targetPositionY = -mouseY * positionRange.y;

      const distanceFromCenter = Math.sqrt(mouseX ** 2 + mouseY ** 2);
      const normalizedDistance = distanceFromCenter / Math.sqrt(2); // √2 es la máxima distancia en esta escala

      // Interpolar la posición Z dentro del rango
      const targetPositionZ = positionRange.z.min + normalizedDistance * (positionRange.z.max - positionRange.z.min);

      object3D.rotation.x = targetRotationX;
      object3D.rotation.y = targetRotationY;

      object3D.position.z = targetPositionZ;
      //   object3D.position.x = targetPositionX;
      //   object3D.position.y = targetPositionY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [object3D, rotationRange, positionRange, canMove]);
};
