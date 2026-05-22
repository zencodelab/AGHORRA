import React from 'react';
import { RigidBody } from '@react-three/rapier';

export default function Cabin() {
  return (
    <group position={[0, 0, 0]}>
      {/* 1. Stone Foundation - Sits slightly off the ground, receives shadows */}
      <RigidBody type="fixed" colliders="cuboid" friction={1.0}>
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.6, 0.4, 6.6]} />
          <meshStandardMaterial 
            color="#474a51" // Charcoal slate stone
            roughness={0.9} 
            metalness={0.15}
          />
        </mesh>
      </RigidBody>

      {/* 2. Corner Wooden Pillars (Visual only/or physics) - Sits in the 4 corners */}
      <RigidBody type="fixed" colliders="cuboid">
        {/* Front-Left Pillar */}
        <mesh position={[-2.9, 1.7, 2.9]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 3.0, 0.4]} />
          <meshStandardMaterial color="#2d1c10" roughness={0.9} />
        </mesh>
        
        {/* Front-Right Pillar */}
        <mesh position={[2.9, 1.7, 2.9]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 3.0, 0.4]} />
          <meshStandardMaterial color="#2d1c10" roughness={0.9} />
        </mesh>

        {/* Back-Left Pillar */}
        <mesh position={[-2.9, 1.7, -2.9]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 3.0, 0.4]} />
          <meshStandardMaterial color="#2d1c10" roughness={0.9} />
        </mesh>

        {/* Back-Right Pillar */}
        <mesh position={[2.9, 1.7, -2.9]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 3.0, 0.4]} />
          <meshStandardMaterial color="#2d1c10" roughness={0.9} />
        </mesh>
      </RigidBody>

      {/* 3. Solid Side Walls & Back Wall */}
      <RigidBody type="fixed" colliders="cuboid">
        {/* Left Wall */}
        <mesh position={[-2.9, 1.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 2.6, 5.4]} />
          <meshStandardMaterial 
            color="#3a2512" // Weathered dark wood logs
            roughness={0.9}
          />
        </mesh>

        {/* Right Wall */}
        <mesh position={[2.9, 1.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 2.6, 5.4]} />
          <meshStandardMaterial 
            color="#3a2512"
            roughness={0.9}
          />
        </mesh>

        {/* Back Wall */}
        <mesh position={[0, 1.7, -2.9]} castShadow receiveShadow>
          <boxGeometry args={[5.6, 2.6, 0.2]} />
          <meshStandardMaterial 
            color="#3a2512"
            roughness={0.9}
          />
        </mesh>
      </RigidBody>

      {/* 4. Front Wall with clear Doorway Entry */}
      <RigidBody type="fixed" colliders="cuboid">
        {/* Front-Left Wall Segment */}
        <mesh position={[-1.95, 1.7, 2.9]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 2.6, 0.2]} />
          <meshStandardMaterial 
            color="#3a2512"
            roughness={0.9}
          />
        </mesh>

        {/* Front-Right Wall Segment */}
        <mesh position={[1.95, 1.7, 2.9]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 2.6, 0.2]} />
          <meshStandardMaterial 
            color="#3a2512"
            roughness={0.9}
          />
        </mesh>

        {/* Lintel/Header above the doorway */}
        <mesh position={[0, 2.7, 2.9]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 0.6, 0.22]} />
          <meshStandardMaterial 
            color="#2d1c10" // Darker accent wood
            roughness={0.9}
          />
        </mesh>
      </RigidBody>

      {/* 5. Pitched Roof Gables (Rustic stacked logs in triangle shape) */}
      <group>
        {/* Front Gable Stack (closes the triangular space under the pitched roof) */}
        <mesh position={[0, 3.25, 2.9]} castShadow>
          <boxGeometry args={[4.2, 0.3, 0.15]} />
          <meshStandardMaterial color="#3a2512" roughness={0.9} />
        </mesh>
        <mesh position={[0, 3.55, 2.9]} castShadow>
          <boxGeometry args={[2.8, 0.3, 0.15]} />
          <meshStandardMaterial color="#3a2512" roughness={0.9} />
        </mesh>
        <mesh position={[0, 3.85, 2.9]} castShadow>
          <boxGeometry args={[1.4, 0.3, 0.15]} />
          <meshStandardMaterial color="#3a2512" roughness={0.9} />
        </mesh>

        {/* Back Gable Stack */}
        <mesh position={[0, 3.25, -2.9]} castShadow>
          <boxGeometry args={[4.2, 0.3, 0.15]} />
          <meshStandardMaterial color="#3a2512" roughness={0.9} />
        </mesh>
        <mesh position={[0, 3.55, -2.9]} castShadow>
          <boxGeometry args={[2.8, 0.3, 0.15]} />
          <meshStandardMaterial color="#3a2512" roughness={0.9} />
        </mesh>
        <mesh position={[0, 3.85, -2.9]} castShadow>
          <boxGeometry args={[1.4, 0.3, 0.15]} />
          <meshStandardMaterial color="#3a2512" roughness={0.9} />
        </mesh>
      </group>

      {/* 6. Pitched Roof Slabs */}
      <RigidBody type="fixed" colliders="cuboid">
        {/* Left Roof Slab (Angled Z-rotation) */}
        <mesh 
          position={[-1.85, 3.75, 0]} 
          rotation={[0, 0, Math.PI / 6]} 
          castShadow 
          receiveShadow
        >
          <boxGeometry args={[4.2, 0.18, 6.8]} />
          <meshStandardMaterial 
            color="#8c3b24" // Rustic warm terracotta red
            roughness={0.8}
            flatShading
          />
        </mesh>

        {/* Right Roof Slab (Angled Z-rotation) */}
        <mesh 
          position={[1.85, 3.75, 0]} 
          rotation={[0, 0, -Math.PI / 6]} 
          castShadow 
          receiveShadow
        >
          <boxGeometry args={[4.2, 0.18, 6.8]} />
          <meshStandardMaterial 
            color="#8c3b24" 
            roughness={0.8}
            flatShading
          />
        </mesh>

        {/* Roof Ridge Cap (sits at top apex) */}
        <mesh position={[0, 4.82, 0]} castShadow>
          <boxGeometry args={[0.3, 0.2, 6.8]} />
          <meshStandardMaterial color="#2d1c10" roughness={0.9} />
        </mesh>
      </RigidBody>

      {/* 7. Cozy Porch Light (Visual element to make it feel extremely premium) */}
      <group position={[0, 2.7, 3.1]}>
        {/* Lantern mesh */}
        <mesh castShadow>
          <boxGeometry args={[0.2, 0.35, 0.2]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Glowing bulb */}
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshBasicMaterial color="#ffe082" />
        </mesh>
        {/* Real point light for evening warm ambience */}
        <pointLight 
          color="#ffb74d" 
          intensity={1.5} 
          distance={8} 
          decay={1.8} 
          castShadow
          shadow-bias={-0.001}
        />
      </group>

      {/* 8. Cozy Fireplace Chimney (Extra premium detail on side wall) */}
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[2.9, 2.5, -1.2]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 4.6, 0.8]} />
          <meshStandardMaterial color="#545454" roughness={0.9} />
        </mesh>
        {/* Chimney Cap */}
        <mesh position={[2.9, 4.9, -1.2]} castShadow>
          <boxGeometry args={[0.8, 0.2, 1.0]} />
          <meshStandardMaterial color="#333333" roughness={0.9} />
        </mesh>
      </RigidBody>
    </group>
  );
}
