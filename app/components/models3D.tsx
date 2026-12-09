'use client';

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  useGLTF,
} from "@react-three/drei";
import { ACESFilmicToneMapping, Box3, Mesh, Vector3, type Group } from "three";
import { useLanguage } from "../modules/language/language";

function Model() {
  const group = useRef<Group>(null);
  const startedAt = useRef<number | null>(null);
  const { scene } = useGLTF("/3D/tower.glb");
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);
  const startY = useMemo(() => {
    const height = new Box3().setFromObject(model).getSize(new Vector3()).y;
    return -Math.max(height * 0.6, 1);
  }, [model]);

  useFrame((state) => {
    if (!group.current || group.current.position.y === 0) return;

    startedAt.current ??= state.clock.elapsedTime;
    const progress = Math.min((state.clock.elapsedTime - startedAt.current) / 1.2, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    group.current.position.y = startY * (1 - easedProgress);
  });

  return (
    <group ref={group} position-y={startY}>
      <Center>
        <primitive object={model} />
      </Center>
    </group>
  );
}

export function Models3D() {
  const { t } = useLanguage();

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 mt-0 origin-center scale-[0.76] sm:mt-12 sm:scale-100"
      aria-label={t.model3D}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [60, 60, 110], fov: 20 }}
        shadows
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <hemisphereLight args={["#e8f1ff", "#28211d", 0.7]} />
        <ambientLight intensity={0.3} />
        <directionalLight
          color="#ffe0bd"
          position={[30, 40, 60]}
          intensity={4.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight
          color="#9abfff"
          position={[-8, 6, -6]}
          intensity={1.8}
        />
        <Suspense fallback={null}>
          <Environment preset="apartment" environmentIntensity={1.2} />
          <Model />
        </Suspense>
        <ContactShadows
          position={[0, -1.2, 0]}
          opacity={0.3}
          scale={5}
          blur={2.5}
          far={4}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/3D/tower.glb");