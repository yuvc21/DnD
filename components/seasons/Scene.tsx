'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import type { Group } from 'three';

const look = {
  1: { a: '#ff8a35', b: '#2f8f9d', fog: '#1c1210' },
  2: { a: '#e6246f', b: '#35d0c4', fog: '#04181b' },
  3: { a: '#ff8a35', b: '#8fc4ee', fog: '#070d1f' },
};
const rand = (i: number, n: number) => ((Math.sin(i * 91.7 + n * 13.3) * 43758.5) % 1);

function World({ id }: { id: 1 | 2 | 3 }) {
  const c = look[id];
  const shards = useRef<Group>(null), beams = useRef<Group>(null);
  useFrame(({ camera, clock, pointer }) => {
    const t = clock.elapsedTime, y = window.scrollY / window.innerHeight;
    shards.current!.rotation.y = t * 0.05 + y * 0.9;
    shards.current!.position.y = y * 2;
    beams.current?.children.forEach((m, i) => (m.rotation.z = Math.sin(t * 0.7 + i * 2 + y) * 0.45));
    camera.position.x += (pointer.x * 1.5 - camera.position.x) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  return (
    <>
      <fog attach="fog" args={[c.fog, 8, 22]} />
      <ambientLight intensity={0.8} />
      <pointLight position={[5, 4, 4]} intensity={120} color={c.a} />
      <pointLight position={[-5, -3, 3]} intensity={120} color={c.b} />
      <group ref={shards}>
        {Array.from({ length: 70 }, (_, i) => (
          <mesh key={i} position={[rand(i, 1) * 10, rand(i, 2) * 12, rand(i, 3) * 8]}
            rotation={[rand(i, 4) * 6, rand(i, 5) * 6, 0]} scale={0.15 + Math.abs(rand(i, 6)) * 0.45}>
            {id === 2 ? <torusGeometry args={[1, 0.06, 6, 32]} /> : <tetrahedronGeometry args={[1]} />}
            <meshStandardMaterial color={i % 2 ? c.a : c.b} flatShading wireframe={id === 3} />
          </mesh>
        ))}
      </group>
      {id !== 3 && (
        <group ref={beams}>
          {[-5, 0, 5].map((x) => (
            <group key={x} position={[x, 7, -4]}>
              <mesh position={[0, -6, 0]}>
                <coneGeometry args={[2.2, 12, 32, 1, true]} />
                <meshBasicMaterial color={id === 2 ? c.b : '#ffd9a8'} transparent opacity={0.09} depthWrite={false} />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </>
  );
}

export default function Scene({ id }: { id: 1 | 2 | 3 }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(!matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !!document.createElement('canvas').getContext('webgl2'));
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" style={{ background: look[id].fog }} aria-hidden>
      {on && (
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 9] }} eventSource={document.body} eventPrefix="client">
          <World id={id} />
        </Canvas>
      )}
    </div>
  );
}
