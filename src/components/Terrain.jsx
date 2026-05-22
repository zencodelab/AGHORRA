import React, { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';

export default function Terrain() {
  // Generate 25 stylized pine trees randomly placed, avoiding the center (cabin area)
  const trees = useMemo(() => {
    const temp = [];
    const count = 28;
    const minDistance = 12; // Avoid spawning trees within 12 units of the cabin (origin)
    const terrainSize = 90; // Spread trees within -45 to 45 bounds
    
    for (let i = 0; i < count; i++) {
      let x, z, dist;
      
      // Keep generating until we find a spot far enough from center
      do {
        x = (Math.random() - 0.5) * terrainSize;
        z = (Math.random() - 0.5) * terrainSize;
        dist = Math.sqrt(x * x + z * z);
      } while (dist < minDistance);

      // Random variation for stylized look
      const heightScale = 0.8 + Math.random() * 0.5;
      const widthScale = 0.8 + Math.random() * 0.4;
      const rotation = Math.random() * Math.PI * 2;
      
      // Select a slightly different green tone for pine needles
      const greens = ['#1d3f27', '#254e32', '#1b4d3e', '#2c5e3b'];
      const leafColor = greens[Math.floor(Math.random() * greens.length)];

      temp.push({
        id: i,
        position: [x, 0, z],
        heightScale,
        widthScale,
        rotation,
        leafColor
      });
    }
    return temp;
  }, []);

  return (
    <group>
      {/* Ground Terrain */}
      <RigidBody type="fixed" colliders="cuboid" friction={1.2}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          {/* Ground is a thick slab so that physics is highly stable */}
          <boxGeometry args={[120, 120, 1]} />
          <meshStandardMaterial 
            color="#556b2f" // Dark Olive Green / Forest soil
            roughness={0.9} 
            metalness={0.1}
          />
        </mesh>
      </RigidBody>

      {/* Decorative grass/soil patches for richer visuals */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.49, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial 
          color="#3f4d2a" // Darker patch for blending
          roughness={0.95}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Stylized Pine Trees with physical trunks */}
      {trees.map((tree) => (
        <group key={tree.id} position={tree.position} rotation={[0, tree.rotation, 0]}>
          
          {/* Trunk with physical collider (using hull auto-collider for cylinder shape) */}
          <RigidBody type="fixed" colliders="hull">
            <mesh position={[0, 1.5 * tree.heightScale, 0]} castShadow receiveShadow>
              <cylinderGeometry 
                args={[
                  0.25 * tree.widthScale, // Top radius
                  0.35 * tree.widthScale, // Bottom radius
                  3.0 * tree.heightScale, // Height
                  8                      // Radial segments
                ]} 
              />
              <meshStandardMaterial 
                color="#4e3629" // Rustic brown trunk
                roughness={0.95} 
              />
            </mesh>
          </RigidBody>

          {/* Stylized Conical Pine Foliage (Stacked Cones) */}
          {/* Lowest cone */}
          <mesh position={[0, 3.2 * tree.heightScale, 0]} castShadow receiveShadow>
            <coneGeometry 
              args={[
                1.5 * tree.widthScale, // Radius
                2.2 * tree.heightScale, // Height
                8                      // Segments
              ]} 
            />
            <meshStandardMaterial 
              color={tree.leafColor} 
              roughness={0.8} 
              flatShading
            />
          </mesh>

          {/* Middle cone */}
          <mesh position={[0, 4.4 * tree.heightScale, 0]} castShadow receiveShadow>
            <coneGeometry 
              args={[
                1.1 * tree.widthScale, // Radius
                1.8 * tree.heightScale, // Height
                8                      // Segments
              ]} 
            />
            <meshStandardMaterial 
              color={tree.leafColor} 
              roughness={0.8} 
              flatShading
            />
          </mesh>

          {/* Top cone */}
          <mesh position={[0, 5.4 * tree.heightScale, 0]} castShadow receiveShadow>
            <coneGeometry 
              args={[
                0.7 * tree.widthScale, // Radius
                1.4 * tree.heightScale, // Height
                8                      // Segments
              ]} 
            />
            <meshStandardMaterial 
              color={tree.leafColor} 
              roughness={0.7} 
              flatShading
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
