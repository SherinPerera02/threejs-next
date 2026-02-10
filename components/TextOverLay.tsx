'use client'

export default function TextOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {/* Top Header */}
      <div className="absolute top-0 left-0 right-0 p-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
          <span className="bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Sherin Perera
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mt-2 font-light">
          Interactive 3D Portfolio
        </p>
      </div>

      {/* Controls */}
      <div className="absolute top-8 right-8 bg-black/40 backdrop-blur-md px-6 py-4 rounded-lg border border-white/20">
        <h3 className="text-white font-bold mb-2 text-sm">Controls</h3>
        <div className="space-y-1 text-xs text-gray-300">
          <div className="flex gap-2">
            <span className="bg-white/20 px-2 py-1 rounded">W</span>
            <span className="bg-white/20 px-2 py-1 rounded">↑</span>
            <span>Forward</span>
          </div>
          <div className="flex gap-2">
            <span className="bg-white/20 px-2 py-1 rounded">S</span>
            <span className="bg-white/20 px-2 py-1 rounded">↓</span>
            <span>Backward</span>
          </div>
          <div className="flex gap-2">
            <span className="bg-white/20 px-2 py-1 rounded">A</span>
            <span className="bg-white/20 px-2 py-1 rounded">←</span>
            <span>Turn Left</span>
          </div>
          <div className="flex gap-2">
            <span className="bg-white/20 px-2 py-1 rounded">D</span>
            <span className="bg-white/20 px-2 py-1 rounded">→</span>
            <span>Turn Right</span>
          </div>
        </div>
      </div>

      {/* Section Labels */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 flex-wrap justify-center">
        <div className="bg-purple-500/80 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
          <span className="text-white text-sm font-medium">💡 Skills</span>
        </div>
        <div className="bg-pink-500/80 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
          <span className="text-white text-sm font-medium">💼 Projects</span>
        </div>
        <div className="bg-cyan-500/80 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
          <span className="text-white text-sm font-medium">👤 About</span>
        </div>
        <div className="bg-amber-500/80 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
          <span className="text-white text-sm font-medium">📧 Contact</span>
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 left-8 bg-black/40 backdrop-blur-md px-4 py-3 rounded-lg border border-white/20 max-w-xs">
        <p className="text-white text-xs">
          🎮 <strong>Drive around</strong> to explore different sections of my portfolio!
        </p>
      </div>
    </div>
  )
}