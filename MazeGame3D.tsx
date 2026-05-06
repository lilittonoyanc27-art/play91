/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, Stars, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { X, RefreshCcw, ArrowRight, Gamepad2, Trophy } from 'lucide-react';

const MAZE_DATA = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 2, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 3, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 1, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

function Player({ position, targetPosition, onReachFinish }: { position: [number, number], targetPosition: [number, number], onReachFinish: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, position[0], delta * 5);
      meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, position[1], delta * 5);
      meshRef.current.rotation.y += delta * 2;
    }
    if (position[0] === targetPosition[0] && position[1] === targetPosition[1]) {
      // Logic for reaching items/finish can go here, but for simplicity we handle it in state
    }
  });

  return (
    <group>
      <RoundedBox ref={meshRef} args={[0.5, 0.5, 0.5]} radius={0.1} smoothness={4} position={[position[0], 0.25, position[1]]}>
        <meshStandardMaterial color="#FFB300" emissive="#FFB300" emissiveIntensity={0.5} />
      </RoundedBox>
      <pointLight position={[position[0], 1, position[1]]} color="#FFB300" intensity={1} distance={3} />
    </group>
  );
}

function Item({ position, label, isCollected }: { position: [number, number], label: string, isCollected: boolean }) {
  if (isCollected) return null;
  return (
    <Float speed={5} rotationIntensity={1} floatIntensity={1}>
      <group position={[position[0], 0.5, position[1]]}>
        <mesh>
          <octahedronGeometry args={[0.2]} />
          <meshStandardMaterial color="#00A8E8" emissive="#00A8E8" emissiveIntensity={2} transparent opacity={0.8} />
        </mesh>
        <Text
          position={[0, 0.5, 0]}
          fontSize={0.2}
          color="white"
          font="https://fonts.gstatic.com/s/notosansarmenian/v26/m8JSjXZ2_m-r7mXay_P1S_Xl49C2M-8mS_P1S_Xl49C2Lw.woff"
        >
          {label}
        </Text>
      </group>
    </Float>
  );
}

export default function MazeGame3D({ onBack }: { onBack: () => void }) {
  const [playerPos, setPlayerPos] = useState<[number, number]>([1, 1]);
  const [collected, setCollected] = useState<boolean>(false);
  const [finished, setFinished] = useState<boolean>(false);
  const [lastMove, setLastMove] = useState<number>(0);

  const movePlayer = (dx: number, dz: number) => {
    if (finished) return;
    const now = Date.now();
    if (now - lastMove < 150) return; // Throttle
    
    const newX = playerPos[0] + dx;
    const newZ = playerPos[1] + dz;

    if (MAZE_DATA[newZ][newX] !== 1) {
      setPlayerPos([newX, newZ]);
      setLastMove(now);

      if (MAZE_DATA[newZ][newX] === 2) {
        setCollected(true);
      }
      if (MAZE_DATA[newZ][newX] === 3 && collected) {
        setFinished(true);
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w') movePlayer(0, -1);
      if (e.key === 'ArrowDown' || e.key === 's') movePlayer(0, 1);
      if (e.key === 'ArrowLeft' || e.key === 'a') movePlayer(-1, 0);
      if (e.key === 'ArrowRight' || e.key === 'd') movePlayer(1, 0);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playerPos, collected, finished, lastMove]);

  return (
    <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col">
      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10">
        <button onClick={onBack} className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition-colors">
          <X className="w-8 h-8" />
        </button>
        <div className="text-center">
          <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">3D ԼԱԲԻՐԻՆԹ</h2>
          <p className="text-arena-light text-sm font-bold">Գտիր բառերը և հասիր ելքին!</p>
        </div>
        <div className="bg-arena-cyan/20 border border-arena-cyan px-6 py-2 rounded-2xl">
           <span className="font-black text-arena-cyan uppercase tracking-widest text-xs">GOAL: LLEVAR</span>
        </div>
      </div>

      <div className="flex-1 relative cursor-move">
        <Canvas shadows camera={{ position: [5, 8, 5], fov: 45 }}>
          <color attach="background" args={['#0F172A']} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} castShadow />
          
          <group position={[-5, 0, -5]}>
            {MAZE_DATA.map((row, z) => row.map((cell, x) => (
              cell === 1 && (
                <RoundedBox key={`${x}-${z}`} args={[1, 0.8, 1]} radius={0.05} position={[x, 0.4, z]}>
                  <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.2} />
                </RoundedBox>
              )
            )))}
            
            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.5, -0.01, 4.5]}>
              <planeGeometry args={[10, 10]} />
              <meshStandardMaterial color="#020617" />
            </mesh>

            <Player position={playerPos} targetPosition={[1, 1]} onReachFinish={() => {}} />
            <Item position={[8, 1]} label="LLEVAR" isCollected={collected} />
            
            {/* Entry / Exit */}
            <mesh position={[1, 0.01, 7]} rotation={[-Math.PI / 2, 0, 0]}>
               <planeGeometry args={[0.8, 0.8]} />
               <meshStandardMaterial color={collected ? "#6BCB77" : "#FF6B35"} emissive={collected ? "#6BCB77" : "#FF6B35"} emissiveIntensity={1} />
            </mesh>
            <Text
              position={[1, 0.6, 7]}
              fontSize={0.2}
              color="white"
              rotation={[0, Math.PI, 0]}
            >
              ԵԼՔ
            </Text>
          </group>

          <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.5} minDistance={5} maxDistance={15} />
        </Canvas>

        {/* Mobile Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 grid grid-cols-3 gap-4 md:hidden">
           <div />
           <button onClick={() => movePlayer(0, -1)} className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center"><ArrowRight className="-rotate-90" /></button>
           <div />
           <button onClick={() => movePlayer(-1, 0)} className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center"><ArrowRight className="rotate-180" /></button>
           <button onClick={() => movePlayer(0, 1)} className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center"><ArrowRight className="rotate-90" /></button>
           <button onClick={() => movePlayer(1, 0)} className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center"><ArrowRight /></button>
        </div>
      </div>

      <AnimatePresence>
        {finished && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-slate-900/90 backdrop-blur-xl flex items-center justify-center z-50 p-6"
          >
            <div className="stadium-card p-12 text-center space-y-8 max-w-sm">
                <div className="w-24 h-24 bg-arena-yellow rounded-full mx-auto flex items-center justify-center">
                    <Trophy className="w-12 h-12 text-slate-900" />
                </div>
                <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter">ՀԱՂԹԱՆԱԿ!</h2>
                <p className="text-arena-light font-bold">Դու հաջողությամբ անցար լաբիրինթը և գտար LLEVAR բայը!</p>
                <button onClick={onBack} className="btn-stadium btn-next w-full">ՀԵՏ ԴԵՊԻ ՄԵՆՅՈՒ</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
