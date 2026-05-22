import React from 'react';
import { Sky } from '@react-three/drei';

export default function GameEnvironment() {
  return (
    <>
      {/* Immersive Sky with golden hour parameters */}
      {/* sunPosition represents a low-angled sun (golden hour) */}
      <Sky 
        distance={450000} 
        sunPosition={[30, 8, -40]} 
        turbidity={8}
        rayleigh={3}
        mieCoefficient={0.005}
        mieDirectionalG={0.82}
      />

      {/* Atmospheric Fog */}
      {/* Matches the dusky blue/golden horizon to blend trees smoothly */}
      <fog attach="fog" args={['#b9c9d6', 30, 110]} />

      {/* Soft Ambient Light: represents sky reflection */}
      <ambientLight intensity={0.4} color="#bacde3" />

      {/* Primary Golden Sunlight: low angle, high intensity, casts soft shadows */}
      <directionalLight
        castShadow
        position={[30, 8, -40]}
        intensity={2.2}
        color="#ffe3b3"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={150}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        shadow-bias={-0.0001}
      />

      {/* Weak secondary bounce light to fill in dark shadows */}
      <directionalLight
        position={[-10, 15, 10]}
        intensity={0.2}
        color="#8aa7c9"
      />
    </>
  );
}
