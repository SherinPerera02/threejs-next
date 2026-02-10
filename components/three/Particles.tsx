'use client'
import { useRef } from 'react'
import { Points, PointMaterial } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo } from 'react'
import * as THREE from 'three'

export default function Particles() {
  const ref = useRef<THREE.Points>(null!)
  
  const particleCount = 5000
  const spread = 25
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread
    }
    return positions
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.05
      ref.current.rotation.x = clock.elapsedTime * 0.03
    }
  })

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial 
        transparent 
        size={0.03} 
        color="#ffffff" 
        opacity={0.6}
        sizeAttenuation
      />
    </Points>
  )
}