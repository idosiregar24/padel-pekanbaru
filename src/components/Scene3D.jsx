import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, SoftShadows, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function RacketPlaceholder() {
  const group = useRef();
  const { mouse, viewport } = useThree();

  // Parallax / Hover effect
  useFrame(() => {
    if (!group.current) return;
    
    // Calculate target rotation based on mouse position
    const targetX = (mouse.y * viewport.height) / 8;
    const targetY = (mouse.x * viewport.width) / 8;

    // Smoothly interpolate current rotation to target rotation
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.1);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.1);
    
    // Slight position shift for complete parallax
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, mouse.x * 1.5, 0.1);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, mouse.y * 1.5, 0.1);
  });

  return (
    <group ref={group} rotation={[0.5, 0, 0]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Racket Head */}
        <mesh position={[0, 1.5, 0]} castShadow>
          <cylinderGeometry args={[2, 2, 0.3, 32]} />
          <meshPhysicalMaterial 
            color="#222" 
            metalness={0.8} 
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
        
        {/* Racket Handle */}
        <mesh position={[0, -1.2, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 2.5, 16]} />
          <meshStandardMaterial color="#aa3bff" roughness={0.6} />
        </mesh>

        {/* Inner detail (Holes placeholder) */}
        <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.7, 1.7, 0.35, 32]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      </Float>
    </group>
  );
}

export default function Scene3D() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
      <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
        <SoftShadows size={10} samples={10} focus={0.5} />
        <ambientLight intensity={0.5} />
        <directionalLight 
          position={[5, 5, 5]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={1024}
        />
        <pointLight position={[-5, -5, -5]} color="#aa3bff" intensity={2} />
        <RacketPlaceholder />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
