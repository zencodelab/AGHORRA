import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { KeyboardControls } from '@react-three/drei';

import GameEnvironment from './Environment';
import Terrain from './Terrain';
import Cabin from './Cabin';
import Player from './Player';

export default function GameScene() {
  // Define WASD + Arrow Keys + Space keybindings for movement controls
  const keyMap = [
    { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
    { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
    { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
    { name: 'right', keys: ['ArrowRight', 'KeyD'] },
    { name: 'jump', keys: ['Space'] },
  ];

  return (
    <div className="w-full h-full relative">
      <KeyboardControls map={keyMap}>
        <Canvas
          shadows
          camera={{ position: [0, 8, 20], fov: 50 }}
          style={{ width: '100%', height: '100%' }}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
        >
          {/* Ambient sky color background */}
          <color attach="background" args={['#b9c9d6']} />

          {/* Suspense wrapper prevents async physics initialization from breaking the render */}
          <Suspense fallback={null}>
            {/* Physics engine with doubled gravity for a responsive, modern game-dev feel */}
            <Physics gravity={[0, -19.6, 0]} timeStep="vary">
              
              {/* Atmospheric elements (fog, sky, light) */}
              <GameEnvironment />

              {/* Physical ground terrain and trees */}
              <Terrain />

              {/* The rustic Nordic Cabin */}
              <Cabin />

              {/* The playable third-person character */}
              <Player />

            </Physics>
          </Suspense>
        </Canvas>
      </KeyboardControls>

      {/* Floating HUD & Instruction Overlays */}
      <div className="absolute top-6 left-6 pointer-events-none select-none">
        <div className="glass px-6 py-4 rounded-2xl flex flex-col gap-1 shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-pulse" />
            <h1 className="text-xl font-bold tracking-wider text-white uppercase font-sans">
              Aghorra Valley
            </h1>
          </div>
          <p className="text-xs text-slate-300">Pre-Alpha 3D Tech Demo</p>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row justify-between items-center pointer-events-none select-none gap-4">
        {/* Controls Help */}
        <div className="glass px-5 py-3.5 rounded-2xl flex items-center gap-4 text-sm text-slate-200 shadow-xl">
          <div className="flex items-center gap-2">
            <kbd className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 font-mono text-xs text-white">W</kbd>
            <kbd className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 font-mono text-xs text-white">A</kbd>
            <kbd className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 font-mono text-xs text-white">S</kbd>
            <kbd className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10 font-mono text-xs text-white">D</kbd>
            <span className="text-xs text-slate-400">/ Arrows to Move</span>
          </div>
          <div className="w-[1px] h-4 bg-white/15" />
          <div className="flex items-center gap-2">
            <kbd className="px-4 py-1 bg-white/10 rounded-md border border-white/10 font-mono text-xs text-white">Space</kbd>
            <span className="text-xs text-slate-400">to Jump</span>
          </div>
        </div>

        {/* Legend / Status */}
        <div className="glass px-5 py-3.5 rounded-2xl text-xs text-slate-300 shadow-xl max-w-xs text-center md:text-right">
          Explore the Nordic valley. Enter the rustic cabin to take shelter or climb the hills.
        </div>
      </div>
    </div>
  );
}
