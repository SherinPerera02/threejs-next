import Navbar from '@/components/Navbar'
import HeroScene from '@/components/three/HeroScene'
import TextOverlay from '@/components/TextOverLay'

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Navbar />
      <HeroScene />
      <TextOverlay />
    </div>
  )
}