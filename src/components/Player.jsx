import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import { RigidBody, CapsuleCollider } from '@react-three/rapier';
import * as THREE from 'three';

export default function Player() {
  const rbRef = useRef();
  const visualGroupRef = useRef();
  
  // Keyboard controls hook
  const [, getKeys] = useKeyboardControls();
  
  // Track movement states
  const rotationY = useRef(0);
  const isGrounded = useRef(true);
  
  // Speed and control parameters
  const walkSpeed = 6.5;
  const turnSpeed = 3.5;
  const jumpImpulse = 6.0;

  useFrame((state, delta) => {
    if (!rbRef.current) return;

    // 1. Get input values
    const { forward, backward, left, right, jump } = getKeys();

    // 2. Handle Rotation (A/D or Left/Right Arrow)
    if (left) {
      rotationY.current += turnSpeed * delta;
    }
    if (right) {
      rotationY.current -= turnSpeed * delta;
    }

    // Update visual mesh orientation to match target heading
    if (visualGroupRef.current) {
      visualGroupRef.current.rotation.y = rotationY.current;
    }

    // 3. Compute Movement Vector (W/S or Up/Down Arrow)
    const linvel = rbRef.current.linvel();
    let vx = 0;
    let vz = 0;

    // Calculate heading direction vector
    const headingX = Math.sin(rotationY.current);
    const headingZ = Math.cos(rotationY.current);

    if (forward) {
      vx = headingX * walkSpeed;
      vz = headingZ * walkSpeed;
    } else if (backward) {
      vx = -headingX * walkSpeed;
      vz = -headingZ * walkSpeed;
    }

    // Check if player is grounded (using vertical velocity threshold)
    // Small buffer to account for minor bounces
    isGrounded.current = Math.abs(linvel.y) < 0.05;

    // 4. Handle Jumping
    let vy = linvel.y;
    if (jump && isGrounded.current) {
      vy = jumpImpulse;
      isGrounded.current = false;
    }

    // Apply linear velocity directly for highly responsive, lag-free character movement
    rbRef.current.setLinvel({ x: vx, y: vy, z: vz }, true);

    // 5. Smooth Third-Person Camera Follow
    const playerPos = rbRef.current.translation();
    
    // Ideal camera position is 7 units behind the player heading, and 3.8 units high
    const camOffsetD = 7.5;
    const camOffsetH = 3.8;

    const targetCamX = playerPos.x - headingX * camOffsetD;
    const targetCamZ = playerPos.z - headingZ * camOffsetD;
    const targetCamY = playerPos.y + camOffsetH;

    // Linearly interpolate camera position for fluid motion
    state.camera.position.x += (targetCamX - state.camera.position.x) * 6 * delta;
    state.camera.position.y += (targetCamY - state.camera.position.y) * 6 * delta;
    state.camera.position.z += (targetCamZ - state.camera.position.z) * 6 * delta;

    // Camera always points slightly above the player's core
    state.camera.lookAt(
      playerPos.x,
      playerPos.y + 1.0,
      playerPos.z
    );
  });

  return (
    <RigidBody 
      ref={rbRef} 
      position={[0, 4, 12]} // Start in front of the cabin porch
      enabledRotations={[false, false, false]} // Keep upright, prevent tipping over
      colliders={false} // Disable auto-colliders to use custom precise capsule collider
      friction={0} // Zero friction prevents stickiness on vertical walls
    >
      {/* Custom capsule collider: 0.5 half-height, 0.4 radius = 1.8 total height */}
      <CapsuleCollider args={[0.5, 0.4]} position={[0, 0.9, 0]} />

      {/* Visual representations (stylized robotic traveler character) */}
      <group ref={visualGroupRef}>
        
        {/* Capsule body */}
        <mesh position={[0, 0.9, 0]} castShadow>
          <capsuleGeometry args={[0.4, 1.0, 8, 16]} />
          <meshStandardMaterial 
            color="#ec407a" // Premium neon rose body color
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Golden utility belt (accent detail) */}
        <mesh position={[0, 0.7, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.15, 12]} />
          <meshStandardMaterial color="#ffd54f" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Stylized Glowing Visor/Eyes (points in forward-facing direction) */}
        <group position={[0, 1.25, 0.28]}>
          {/* Main visor bar */}
          <mesh castShadow>
            <boxGeometry args={[0.48, 0.14, 0.15]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.2} />
          </mesh>
          {/* Visor glow */}
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[0.42, 0.08, 0.02]} />
            <meshBasicMaterial color="#00e5ff" /> {/* Cyber cyan glow */}
          </mesh>
        </group>

        {/* Back-mounted solar traveler battery/pack */}
        <mesh position={[0, 0.9, -0.3]} castShadow>
          <boxGeometry args={[0.3, 0.6, 0.2]} />
          <meshStandardMaterial color="#2d3748" roughness={0.5} />
        </mesh>
        {/* Pack battery light */}
        <mesh position={[0, 1.0, -0.41]}>
          <sphereGeometry args={[0.04, 6, 6]} />
          <meshBasicMaterial color="#00e676" />
        </mesh>
      </group>
    </RigidBody>
  );
}
