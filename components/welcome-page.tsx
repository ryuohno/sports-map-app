"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Float, Environment } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { MapPin, Dumbbell, Users } from "lucide-react"
import { useRef } from "react"
import type * as THREE from "three"

function SportsIcon({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} />
      </mesh>
    </Float>
  )
}

function MapPinModel({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group position={position}>
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#ff6b35" emissive="#ff6b35" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[0.15, 0.6, 32]} />
          <meshStandardMaterial color="#ff6b35" />
        </mesh>
      </group>
    </Float>
  )
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#4ecdc4" />

      {/* Central platform/map base */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[3, 3, 0.2, 64]} />
        <meshStandardMaterial color="#4ecdc4" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* Map pins */}
      <MapPinModel position={[-1.5, 0, 1]} />
      <MapPinModel position={[1.5, 0, -1]} />
      <MapPinModel position={[0, 0, 1.5]} />
      <MapPinModel position={[-1, 0, -1.5]} />
      <MapPinModel position={[1, 0, 0.5]} />

      {/* Floating sports icons */}
      <SportsIcon position={[-2, 1, 0]} color="#ff6b35" />
      <SportsIcon position={[2, 1.5, 0]} color="#4ecdc4" />
      <SportsIcon position={[0, 2, 2]} color="#95e1d3" />
      <SportsIcon position={[-1.5, 1.8, -1.5]} color="#ff6b35" />
      <SportsIcon position={[1.5, 1.3, 1.5]} color="#4ecdc4" />

      {/* Orbiting rings */}
      <Float speed={0.5} rotationIntensity={0.2}>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[4, 0.05, 16, 100]} />
          <meshStandardMaterial color="#ff6b35" transparent opacity={0.3} />
        </mesh>
      </Float>

      <Float speed={0.7} rotationIntensity={0.3}>
        <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[3.5, 0.05, 16, 100]} />
          <meshStandardMaterial color="#4ecdc4" transparent opacity={0.3} />
        </mesh>
      </Float>

      <Environment preset="sunset" />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
    </>
  )
}

interface WelcomePageProps {
  onEnter: () => void
}

export function WelcomePage({ onEnter }: WelcomePageProps) {
  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-background via-background to-primary/10">
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* 3D Scene */}
        <div className="w-full h-[60vh] max-w-4xl">
          <Canvas camera={{ position: [0, 3, 8], fov: 50 }}>
            <Scene3D />
          </Canvas>
        </div>

        {/* Title and Content */}
        <div className="text-center space-y-6 px-4 mt-8">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-1000">
            みんなのASOVIVA!
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            地域スポーツマップ
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span>施設を探す</span>
            </div>
            <div className="flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-secondary" />
              <span>運動を楽しむ</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <span>みんなで共有</span>
            </div>
          </div>

          <Button
            onClick={onEnter}
            size="lg"
            className="mt-8 px-8 py-6 text-lg animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 hover:scale-105 transition-transform"
          >
            アプリを始める
          </Button>
        </div>
      </div>
    </div>
  )
}
