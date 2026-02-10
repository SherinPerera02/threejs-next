'use client'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Car from './Car'
import World from './World'

export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas 
        shadows
        camera={{ position: [0, 15, 15], fov: 50 }}
      >
        <color attach="background" args={["#0f172a"]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[10, 20, 10]} 
          intensity={1} 
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={50}
          shadow-camera-left={-25}
          shadow-camera-right={25}
          shadow-camera-top={25}
          shadow-camera-bottom={-25}
        />
        <pointLight position={[-10, 10, -10]} intensity={0.5} color="#8b5cf6" />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#ec4899" />

        {/* 3D World */}
        <World />
        <Car />

        {/* Optional: Uncomment for manual camera control */}
        {/* <OrbitControls /> */}
      </Canvas>
    </div>
  )
}