'use client'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

// ✏️ CUSTOMIZE YOUR SKILLS HERE
const skills = [
  { name: 'Python', color: '#3776ab' },
  { name: 'Java', color: '#f89820' },
  { name: 'React', color: '#61dafb' },
  { name: 'Next.js', color: '#000000' },
  { name: 'HTML', color: '#e34c26' },
  { name: 'CSS', color: '#264de4' },
  { name: 'Node.js', color: '#339933' },
  { name: 'Git', color: '#f05032' },
]

export default function SkillCubes() {
  return (
    <group position={[0, -1.5, 0]}>
      {skills.map((skill, i) => (
        <Cube key={i} skill={skill} index={i} />
      ))}
    </group>
  )
}

function Cube({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.elapsedTime * 0.5
      meshRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.2
    }
  })

  const xPos = (index - skills.length / 2 + 0.5) * 1.2

  return (
    <mesh ref={meshRef} position={[xPos, 0, 0]}>
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <meshStandardMaterial 
        color={skill.color} 
        metalness={0.3} 
        roughness={0.4}
        emissive={skill.color}
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}