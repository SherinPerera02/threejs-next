'use client'
import { Float } from '@react-three/drei'

export default function FloatingAvatar() {
  return (
    <Float speed={1.5} floatIntensity={1.5}>
      <group position={[0, 1.2, 0]}>
        {/* Head */}
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial 
            color="#fbbf24" 
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>
        {/* Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.6, 0.8, 0.4]} />
          <meshStandardMaterial 
            color="#3b82f6"
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>
        {/* Left Eye */}
        <mesh position={[-0.15, 0.7, 0.35]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
        {/* Right Eye */}
        <mesh position={[0.15, 0.7, 0.35]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
      </group>
    </Float>
  )
}