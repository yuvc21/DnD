'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const ORANGE = '#ff8a35', BLUE = '#8fc4ee';
const HOOP = new THREE.Vector3(0, 2, -7);
const ramp = (p: number, a: number, b: number) => THREE.MathUtils.smoothstep(p, a, b);

function Scene({ still }: { still: boolean }) {
  const ball = useRef<THREE.Group>(null);
  const burst = useRef<THREE.Points>(null);
  const progress = useRef(0);
  const sparks = useMemo(() => {
    const a = new Float32Array(900);
    for (let i = 0; i < a.length; i += 3) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(0.5 + Math.random());
      a.set([v.x, v.y, v.z], i);
    }
    return a;
  }, []);
  const dust = useMemo(
    () => Float32Array.from({ length: 1800 }, () => (Math.random() - 0.5) * 30), []);

  useFrame(({ camera, clock, size }) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const target = still || max <= 0 ? 0 : window.scrollY / max;
    progress.current += (target - progress.current) * 0.07;
    const p = progress.current, t = still ? 0 : clock.elapsedTime;
    const wide = size.width > 768;
    const fly = ramp(p, 0.25, 0.65), drop = ramp(p, 0.65, 0.8);

    const start = new THREE.Vector3(wide ? 2.6 : 0.8, -1.6 + Math.abs(Math.sin(t * 2.6)) * 2, 0);
    const pos = start.lerp(HOOP.clone().add(new THREE.Vector3(0, 0.8, 0)), fly);
    pos.y += Math.sin(fly * Math.PI) * 2.5 - drop * 3.2;
    ball.current!.position.copy(pos);
    ball.current!.rotation.set(t * 1.5 + p * 14, t * 0.5, 0.3);

    camera.position.set(Math.sin(p * Math.PI) * 3, 1 + fly, 8 - fly * 6);
    camera.lookAt(0, fly * 1.6, -fly * 7);

    const b = ramp(p, 0.68, 0.92);
    burst.current!.scale.setScalar(0.1 + b * 7);
    (burst.current!.material as THREE.PointsMaterial).opacity = b > 0 ? 1 - b : 0;
  });

  return (
    <>
      <fog attach="fog" args={['#070d1f', 9, 28]} />
      <ambientLight intensity={0.7} />
      <spotLight position={[6, 9, 4]} intensity={400} color="#ffd0a0" angle={0.6} penumbra={1} />
      <pointLight position={[-6, 3, -4]} intensity={90} color={BLUE} />

      <group ref={ball}>
        <mesh>
          <sphereGeometry args={[0.95, 48, 48]} />
          <meshStandardMaterial color={ORANGE} roughness={0.7} />
        </mesh>
        {[[0, 0], [Math.PI / 2, 0], [0, Math.PI / 4], [0, -Math.PI / 4]].map(([x, y], i) => (
          <mesh key={i} rotation={[x, y, 0]}>
            <torusGeometry args={[0.952, 0.018, 8, 80]} />
            <meshBasicMaterial color="#1b1020" />
          </mesh>
        ))}
      </group>

      <group position={HOOP}>
        <mesh position={[0, 0.9, -1.4]}>
          <boxGeometry args={[4, 2.4, 0.08]} />
          <meshStandardMaterial color={BLUE} transparent opacity={0.22} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.25, 0.08, 12, 60]} />
          <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0, -0.75, 0]}>
          <cylinderGeometry args={[1.22, 0.7, 1.5, 16, 4, true]} />
          <meshBasicMaterial color="white" wireframe transparent opacity={0.45} />
        </mesh>
        <points ref={burst}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[sparks, 3]} />
          </bufferGeometry>
          <pointsMaterial color={ORANGE} size={0.12} transparent depthWrite={false} />
        </points>
      </group>

      <group position={[0, -2.6, -4]} rotation={[-Math.PI / 2, 0, 0]}>
        <gridHelper args={[30, 30, '#22345f', '#16244a']} rotation={[Math.PI / 2, 0, 0]} />
        {[2, 7].map((r) => (
          <mesh key={r}>
            <ringGeometry args={[r, r + 0.07, 96]} />
            <meshBasicMaterial color={r === 2 ? ORANGE : BLUE} />
          </mesh>
        ))}
      </group>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial color={BLUE} size={0.04} transparent opacity={0.7} />
      </points>
    </>
  );
}

export default function Arena() {
  const [mode, setMode] = useState<'off' | 'live' | 'still'>('off');
  useEffect(() => {
    if (!document.createElement('canvas').getContext('webgl2')) return;
    setMode(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'still' : 'live');
  }, []);
  if (mode === 'off') return null;
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1, 8], fov: 50 }}
        frameloop={mode === 'still' ? 'demand' : 'always'}>
        <Scene still={mode === 'still'} />
      </Canvas>
    </div>
  );
}
