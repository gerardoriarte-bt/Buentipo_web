'use client';

import { useRef, useEffect } from 'react';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

import { RGBPoint } from '@/interfaces';

export const MatrixRender = ({ points, center }: PropsPoints) => {
  const pointsRef = useRef<THREE.Group<THREE.Object3DEventMap>>(null);
  const ampls = useRef<number[][]>([]);
  const { camera } = useThree();
  const time = useRef(0);

  useEffect(() => {
    if (!pointsRef.current || !points) return;

    pointsRef.current.clear();
    camera.position.z = 500;

    const geometry = new THREE.BufferGeometry();
    const verts: number[] = [];
    const colors: number[] = [];

    // Convert points into a format suitable for Three.js
    points.forEach((row, y) => {
      row.forEach((value, x) => {
        const { point, rgb } = value;
        const [r, g, b] = rgb;

        if (point === -1) return;

        const centerX = points[0].length / 2;
        const centerY = points.length / 2;

        const variation = (Math.PI * point) / 2;
        // const variation = (Math.PI * point) / 20;

        const [posX, posY, posZ] = [center ? centerX - x : -x + 100, centerY - y, variation];
        // const [posX, posY, posZ] = [centerX - x, centerY - y, variation];

        verts.push(posX, posY, posZ); // Invert the Y-axis to match the image direction
        // vertices.push(x, -y, 0); // Plane projection
        const color = new THREE.Color(r / 255, g / 255, b / 255); // Restore color
        colors.push(color.r, color.g, color.b);
      });
    });

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.rotateY(Math.PI);

    const material = new THREE.PointsMaterial({ size: 0.5, vertexColors: true, transparent: true });

    const imagePoints = new THREE.Points(geometry, material);

    pointsRef.current.add(imagePoints);
  }, [points, camera, center]);

  // useEffect(() => {
  //   if (!pointsRef.current) return;

  //   pointsRef.current.clear();

  //   return () => {};
  // }, [points]);

  useEffect(() => {
    if (!points || points.length === 0) return;

    ampls.current = points.map((row, y) => {
      return row.map((_, x) => {
        const distanceToCenter = Math.sqrt(Math.pow(x - points[0].length / 2, 2) + Math.pow(y - points.length / 2, 2));
        return Math.max(0.1, 1 / distanceToCenter);
      });
    });
  }, [points]);

  useFrame(() => {
    if (!pointsRef.current || !pointsRef.current.children) return;

    camera.position.x += Math.sin(time.current) * 1.3;
    camera.position.y += Math.cos(time.current) * 1.3;
  });

  // useFrame(() => {
  //   if (!pointsRef.current || !pointsRef.current.children) return;

  //   const fixedDelta = +time.current.toFixed(2);
  //   const obj = pointsRef.current.children[0];

  //   if (fixedDelta === 0) {
  //     obj.rotation.x = -obj.scale.y * 1.5;

  //     camera.position.z = 400;
  //   } else if (fixedDelta >= 3 && fixedDelta < 8) {
  //     camera.position.z += time.current / 3;
  //     obj.rotation.x += time.current / 680;
  //     // camera.translateZ(33);
  //     // camera.position.z = 1000;
  //   }

  //   // pointsRef.current.children[0].rotation.y += 0.01;
  // });

  useFrame(() => {
    if (!pointsRef.current || !pointsRef.current.children) return;

    time.current += 0.025; // Speed
  });

  return <group ref={pointsRef} />;
};

const ThreeJSImagePoints = ({ points, center, canvasRef }: Props) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
      }}
    >
      <Canvas
        ref={canvasRef}
        gl={{
          preserveDrawingBuffer: true,
        }}
        camera={{ position: [0, 0, 1000], fov: 75 }}
      >
        <ambientLight intensity={100} />
        <pointLight position={[0, 0, 1000]} />
        <OrbitControls />
        <MatrixRender points={points} center={center} />
      </Canvas>
    </div>
  );
};

interface Props {
  points: RGBPoint[][];
  center: boolean;
  canvasRef?: React.RefObject<HTMLCanvasElement>;
}

interface PropsPoints extends Omit<Props, 'canvasRef'> {
  center: boolean;
}

export default ThreeJSImagePoints;
