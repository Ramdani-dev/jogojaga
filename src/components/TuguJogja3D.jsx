import { Suspense, useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, useGLTF, Center } from "@react-three/drei";
import * as THREE from "three";

function TuguModel() {
  const { scene } = useGLTF("/TuguJogja.glb");
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.004;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.06;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.06} floatIntensity={0.15}>
      <group ref={groupRef} position={[0, -3.5, 0]}>
        <Center bottom scale={0.4}>
          <primitive object={scene} />
        </Center>
      </group>
    </Float>
  );
}

useGLTF.preload("/TuguJogja.glb");

function GoldenParticles() {
  const count = 120;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    return arr;
  }, []);

  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.012;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#C8A951"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function TuguJogja3D() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        <div style={{ fontSize: "8rem" }}>🏛️</div>
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "1.5rem",
            color: "var(--emas-keraton)",
          }}
        >
          Tugu Yogyakarta
        </div>
      </div>
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 3, 13], fov: 45 }}
      style={{ background: "transparent" }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          setHasError(true);
        });
      }}
    >
      <ambientLight intensity={0.6} color="#FFF8E8" />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#FFF5E0" />
      <directionalLight position={[-4, 6, -5]} intensity={0.6} color="#C8A951" />
      <pointLight position={[0, 8, 0]} intensity={1} color="#C8A951" distance={15} />
      <pointLight position={[0, -1, 4]} intensity={0.4} color="#E0C878" distance={10} />
      
      <Suspense fallback={null}>
        <TuguModel />
      </Suspense>
      <GoldenParticles />
    </Canvas>
  );
}
