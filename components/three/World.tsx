'use client'
import * as THREE from 'three'

export default function World() {
  return (
    <>
      {/* Main Floor */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>

      {/* Grid Lines */}
      <gridHelper args={[50, 50, '#334155', '#1e293b']} position={[0, 0.01, 0]} />

      {/* Skills Section - Top Left */}
      <group position={[-10, 0, -10]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[6, 1, 6]} />
          <meshStandardMaterial color="#8b5cf6" metalness={0.3} roughness={0.7} />
        </mesh>
        <mesh position={[-2, 1.5, 0]} castShadow>
          <boxGeometry args={[0.5, 2, 0.5]} />
          <meshStandardMaterial color="#a78bfa" />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow>
          <boxGeometry args={[0.5, 2.5, 0.5]} />
          <meshStandardMaterial color="#a78bfa" />
        </mesh>
        <mesh position={[2, 1.5, 0]} castShadow>
          <boxGeometry args={[0.5, 1.5, 0.5]} />
          <meshStandardMaterial color="#a78bfa" />
        </mesh>
      </group>

      {/* Projects Section - Top Right */}
      <group position={[10, 0, -10]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[6, 1, 6]} />
          <meshStandardMaterial color="#ec4899" metalness={0.3} roughness={0.7} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[i * 2 - 2, 1.2, 0]} castShadow>
            <boxGeometry args={[1.5, 1.5, 0.1]} />
            <meshStandardMaterial color="#f472b6" />
          </mesh>
        ))}
      </group>

      {/* About Section - Bottom Left */}
      <group position={[-10, 0, 10]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[6, 1, 6]} />
          <meshStandardMaterial color="#06b6d4" metalness={0.3} roughness={0.7} />
        </mesh>
        <mesh position={[0, 2, 0]} castShadow>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshStandardMaterial color="#22d3ee" />
        </mesh>
      </group>

      {/* Contact Section - Bottom Right */}
      <group position={[10, 0, 10]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[6, 1, 6]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.3} roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow>
          <torusGeometry args={[1.2, 0.4, 16, 32]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
      </group>

      {/* Center Piece */}
      <group position={[0, 0, -2]}>
        <mesh position={[0, 1.5, 0]} castShadow>
          <boxGeometry args={[3, 3, 0.5]} />
          <meshStandardMaterial 
            color="#3b82f6" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#3b82f6"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      {/* Decorative Spheres */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        const radius = 15
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, 0.5, Math.sin(angle) * radius]}
            castShadow
          >
            <sphereGeometry args={[0.5, 16, 16]} />
            <meshStandardMaterial color="#ffffff" metalness={0.5} />
          </mesh>
        )
      })}

      {/* Boundary Walls */}
      {[-25, 25].map((x) => (
        <mesh key={`wall-x-${x}`} position={[x, 2, 0]} receiveShadow>
          <boxGeometry args={[1, 4, 52]} />
          <meshStandardMaterial color="#0f172a" transparent opacity={0.3} />
        </mesh>
      ))}
      {[-25, 25].map((z) => (
        <mesh key={`wall-z-${z}`} position={[0, 2, z]} receiveShadow>
          <boxGeometry args={[52, 4, 1]} />
          <meshStandardMaterial color="#0f172a" transparent opacity={0.3} />
        </mesh>
      ))}
    </>
  )
}
