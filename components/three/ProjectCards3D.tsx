'use client'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// ✏️ CUSTOMIZE YOUR PROJECTS HERE
const projects = [
  { title: 'Portfolio', color: '#8b5cf6' },
  { title: 'E-Commerce', color: '#ec4899' },
  { title: 'Dashboard', color: '#06b6d4' },
]

export default function ProjectCards3D() {
  return (
    <group position={[0, -3.2, 0]}>
      {projects.map((project, i) => (
        <ProjectCard key={i} project={project} index={i} />
      ))}
    </group>
  )
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const xPos = (index - 1) * 2.8

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(clock.elapsedTime + index) * 0.1
      meshRef.current.rotation.z = Math.sin(clock.elapsedTime * 0.5 + index) * 0.05
    }
  })

  return (
    <mesh ref={meshRef} position={[xPos, 0, 0]}>
      <boxGeometry args={[2, 1.2, 0.15]} />
      <meshStandardMaterial 
        color={project.color} 
        metalness={0.5} 
        roughness={0.3}
        emissive={project.color}
        emissiveIntensity={0.3}
      />
    </mesh>
  )
}