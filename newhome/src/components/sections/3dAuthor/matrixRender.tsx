'use client';

import { useRef, useEffect, useState } from 'react';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

import { animateBetween, degreesToRads, easeIn, easeInOutCubic, radsToDegrees } from '@/utils';
import { useSmoothMouseInteraction } from '@/hooks/';
import { RGBPoint } from '@/interfaces';

export const MatrixRender = ({ points, center, setCamera, setObject3D, canMove, stopRotation }: PropsPoints) => {
  const { camera } = useThree();

  const groupRef = useRef<THREE.Group<THREE.Object3DEventMap>>(null);
  const time = useRef(0);

  useEffect(() => {
    if (!groupRef.current || !points || !camera) return;

    groupRef.current.clear();
    setObject3D(groupRef.current);
    // camera.position.z = 500;

    const geometry = new THREE.BufferGeometry();
    const vertices: number[] = [];
    const colors: number[] = [];

    points.forEach((row, y) => {
      row.forEach((value, x) => {
        const { point, rgb } = value;
        const [r, g, b] = rgb;

        if (point === -1) return;

        const centerX = points[0].length / 2;
        const centerY = points.length / 2;

        const variation = (Math.PI * point) / 2;

        const [posX, posY, posZ] = [center ? centerX - x : -x + 100, centerY - y, variation];

        vertices.push(posX, posY, posZ);
        // colors.push(r / 255, g / 255, b / 255);
        // colors.push(r / 0, g / 0, b / 0);

        const color = new THREE.Color(r / 255, g / 255, b / 255); // Restore color
        colors.push(color.r, color.g, color.b);
      });
    });

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.rotateY(Math.PI);

    // const material = new THREE.PointsMaterial({ size: 0.5, vertexColors: true, transparent: true });
    const material = new THREE.PointsMaterial({ size: 0.4, vertexColors: true, transparent: true });

    const imagePoints = new THREE.Points(geometry, material);

    if (groupRef.current) groupRef.current.add(imagePoints);
  }, [points, camera, center, setObject3D]);

  useFrame(() => {
    time.current += 0.025; // Speed
  });

  useFrame(() => {
    if (!groupRef.current || !groupRef.current.children || canMove || stopRotation) return;

    const currentDegrees = radsToDegrees(groupRef.current.rotation.z);

    if (currentDegrees >= 90) return;

    groupRef.current.rotation.z += time.current * 0.001;
  });

  useFrame(() => {
    if (!groupRef.current || !groupRef.current.children || stopRotation) return;
    if (!canMove) return;

    // const currentDegrees = radsToDegrees(groupRef.current.rotation.z);

    groupRef.current.rotation.y += Math.sin(time.current) * 0.05;
    groupRef.current.rotation.x += Math.cos(time.current) * 0.05;
  });

  // Save the camera to the state
  useEffect(() => {
    if (camera) setCamera(camera);
  }, [camera, setCamera]);

  return <group ref={groupRef} />;
};

const ThreeJSImagePoints = ({ points, center, canvasRef, isInitial, loading }: Props) => {
  const [preparing, setPreparing] = useState(true);
  const [canMove, setCanMove] = useState(false);
  const [stopRotation, setStopRotation] = useState(false);

  const [object3D, setObject3D] = useState<THREE.Group<THREE.Object3DEventMap>>();
  const [camera, setCamera] = useState<THREE.Camera>();

  useSmoothMouseInteraction(
    object3D,
    { x: 0.3, y: 0.3 },
    { x: 100, y: 100, z: { min: 0, max: 400 } },
    canMove,
    0.05,
    !isInitial
  );

  useEffect(() => {
    setPreparing(true);
    setCanMove(false);

    if (!object3D || !camera) return;

    console.log('Loaded object and camera');

    const animateEntrance = () => {
      setPreparing(false);
      setStopRotation(true);

      object3D.rotation.x = degreesToRads(-75);
      object3D.rotation.y = degreesToRads(-25);
      object3D.rotation.z = degreesToRads(80);
      // object3D.rotation.z = degreesToRads(90);

      object3D.position.z = 700;

      const initialZ = object3D.position.z;
      const rotZ = radsToDegrees(object3D.rotation.z);
      const rotY = radsToDegrees(object3D.rotation.y);
      const rotX = radsToDegrees(object3D.rotation.x);

      animateBetween(
        0,
        initialZ,
        9500,
        increment => {
          object3D.position.z = initialZ - increment;
        },
        easeIn
      );

      animateBetween(
        0,
        75,
        10000,
        increment => {
          object3D.rotation.x = degreesToRads(rotX + increment);
        },
        easeInOutCubic
      );

      animateBetween(
        0,
        25,
        10100,
        increment => {
          object3D.rotation.y = degreesToRads(rotY + increment);
        },
        easeIn
      );

      animateBetween(
        0,
        80,
        9500,
        increment => {
          object3D.rotation.z = degreesToRads(rotZ - increment);
        },
        easeIn
      );

      // setTimeout(() => {
      //   // Restore FOV
      //   animateBetween(
      //     0,
      //     700,
      //     1000,
      //     increment => {
      //       object3D.position.z = 900 - increment;
      //     },
      //     easeOut
      //   );
      // }, 3000);

      // // Movement
      // setTimeout(() => {
      //   setTimeout(() => {
      //     setStopRotation(true);
      //   }, 300);

      //   const rotZ = radsToDegrees(object3D.rotation.z);
      //   const rotY = radsToDegrees(object3D.rotation.y);
      //   // const rotX = radsToDegrees(object3D.rotation.x);

      //   // console.log('Initial R:', {
      //   //   x: rotX,
      //   //   y: rotY,
      //   //   z: rotZ,
      //   // });

      //   // Restore FOV
      //   animateBetween(
      //     0,
      //     200,
      //     2000,
      //     increment => {
      //       object3D.position.z = 200 - increment;
      //     },
      //     easeOut
      //   );

      //   // const remainingRotY = 360 - rotY;

      //   // Restore Rotation Y
      //   animateBetween(
      //     0,
      //     rotY,
      //     2000,
      //     increment => {
      //       object3D.rotation.y = degreesToRads(rotY - increment);
      //     },
      //     easeOut
      //   );

      //   // Restore Rotation Z
      //   animateBetween(
      //     0,
      //     360 - rotZ,
      //     1000,
      //     increment => {
      //       object3D.rotation.z = degreesToRads(rotZ + increment);
      //     },
      //     easeOut
      //   );

      //   // Restore Rotation X
      //   animateBetween(
      //     0,
      //     75,
      //     1000,
      //     increment => {
      //       object3D.rotation.x = degreesToRads(-75 + increment);
      //     },
      //     easeOut
      //   );
      // }, 5000);

      setTimeout(() => {
        setStopRotation(false);
        setCanMove(true);
      }, 10100);
    };

    animateEntrance();
  }, [object3D, isInitial, camera]);

  return (
    <div
      style={
        {
          // width: '100%',
          // height: '100%',
        }
      }
      className={`
        h-full flex items-center
        ${isInitial ? 'justify-center w-full' : 'justify-end w-full md:w-[150%]'}
      `}
    >
      <Canvas
        className={`
          ${preparing || loading ? 'opacity-0' : 'opacity-100'}
          !transition-all !duration-1000 !ease-out
        `}
        style={{
          width: '150%',
          // width: canMove ? (isInitial ? '100%' : '50%') : '100%',
        }}
        ref={canvasRef}
        gl={{
          preserveDrawingBuffer: true,
        }}
        camera={{ position: [0, 0, 800], fov: 75, far: 10000 }}
      >
        <ambientLight intensity={100} />
        <pointLight position={[0, 0, 500]} />
        {/* <OrbitControls /> */}
        <MatrixRender
          points={points}
          center={center}
          setCamera={setCamera}
          setObject3D={setObject3D}
          canMove={canMove}
          stopRotation={stopRotation}
        />
      </Canvas>
    </div>
  );
};

interface Props {
  points: RGBPoint[][];
  center: boolean;
  canvasRef?: React.RefObject<HTMLCanvasElement>;
  isInitial?: boolean;
  loading?: boolean;
}

interface PropsPoints extends Omit<Props, 'canvasRef'> {
  center: boolean;
  setCamera: (camera: THREE.Camera) => void;
  setObject3D: (object3D: THREE.Group<THREE.Object3DEventMap>) => void;
  canMove: boolean;
  stopRotation?: boolean;
}

export default ThreeJSImagePoints;
