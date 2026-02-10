'use client'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useKeyboard } from '@/hooks/useKeyboard'

export default function Car() {
  const carRef = useRef<THREE.Group>(null!)
  const velocityRef = useRef({ x: 0, z: 0 })
  const rotationRef = useRef(0)
  const keys = useKeyboard()

  useFrame((state, delta) => {
    if (!carRef.current) return

    const speed = 5
    const rotationSpeed = 2
    const friction = 0.95

    // Handle rotation
    if (keys.left) rotationRef.current += rotationSpeed * delta
    if (keys.right) rotationRef.current -= rotationSpeed * delta

    // Calculate forward direction based on current rotation
    const forwardX = Math.sin(rotationRef.current)
    const forwardZ = Math.cos(rotationRef.current)

    // Handle movement
    if (keys.forward) {
      velocityRef.current.x += forwardX * speed * delta
      velocityRef.current.z += forwardZ * speed * delta
    }
    if (keys.backward) {
      velocityRef.current.x -= forwardX * speed * delta
      velocityRef.current.z -= forwardZ * speed * delta
    }

    // Apply friction
    velocityRef.current.x *= friction
    velocityRef.current.z *= friction

    // Update position
    carRef.current.position.x += velocityRef.current.x
    carRef.current.position.z += velocityRef.current.z
    carRef.current.rotation.y = rotationRef.current

    // Keep car in bounds
    const boundary = 20
    carRef.current.position.x = Math.max(-boundary, Math.min(boundary, carRef.current.position.x))
    carRef.current.position.z = Math.max(-boundary, Math.min(boundary, carRef.current.position.z))

    // Camera follows car with smooth damping
    const cameraTarget = new THREE.Vector3(
      carRef.current.position.x,
      carRef.current.position.y + 10,
      carRef.current.position.z + 8
    )
    state.camera.position.lerp(cameraTarget, delta * 2)
    state.camera.lookAt(carRef.current.position)
  })

  return (
    <group ref={carRef} position={[0, 0.5, 5]}>
      {/* Car Body */}
      <mesh castShadow>
        <boxGeometry args={[1.2, 0.6, 2]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Car Roof */}
      <mesh position={[0, 0.5, -0.2]} castShadow>
        <boxGeometry args={[1, 0.6, 1]} />
        <meshStandardMaterial color="#2563eb" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Wheels */}
      <mesh position={[-0.6, -0.3, 0.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.2, 16]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[0.6, -0.3, 0.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.2, 16]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[-0.6, -0.3, -0.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.2, 16]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[0.6, -0.3, -0.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.2, 16]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>

      {/* Headlights */}
      <mesh position={[0.4, 0, 1.05]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.4, 0, 1.05]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}
