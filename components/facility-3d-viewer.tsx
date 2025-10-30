"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, PerspectiveCamera, Text3D, Center } from "@react-three/drei"
import { Suspense } from "react"
import type { FacilityType } from "@/lib/facilities-data"

interface Facility3DViewerProps {
  facilityType: FacilityType
  facilityName: string
}

// 3D models for different facility types
function GymModel() {
  return (
    <group>
      {/* Dumbbell */}
      <mesh position={[-0.5, 0, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 1, 16]} />
        <meshStandardMaterial color="#ff6b35" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-0.9, 0, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#ff6b35" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-0.1, 0, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#ff6b35" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Kettlebell */}
      <mesh position={[0.6, -0.2, 0]} castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#4ecdc4" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.6, 0.1, 0]} castShadow>
        <torusGeometry args={[0.15, 0.05, 8, 16]} />
        <meshStandardMaterial color="#4ecdc4" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}

function ParkModel() {
  return (
    <group>
      {/* Tree trunk */}
      <mesh position={[0, -0.3, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 0.8, 8]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      {/* Tree foliage */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <coneGeometry args={[0.5, 0.8, 8]} />
        <meshStandardMaterial color="#4ecdc4" />
      </mesh>
      <mesh position={[0, 0.7, 0]} castShadow>
        <coneGeometry args={[0.4, 0.6, 8]} />
        <meshStandardMaterial color="#45b7aa" />
      </mesh>
      {/* Bench */}
      <mesh position={[0.8, -0.5, 0]} castShadow>
        <boxGeometry args={[0.6, 0.1, 0.3]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      <mesh position={[0.8, -0.3, 0.12]} castShadow>
        <boxGeometry args={[0.6, 0.3, 0.05]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
    </group>
  )
}

function TrampolineModel() {
  return (
    <group>
      {/* Trampoline frame */}
      <mesh position={[0, -0.2, 0]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
        <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Trampoline surface */}
      <mesh position={[0, -0.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.02, 32]} />
        <meshStandardMaterial color="#ff6b35" />
      </mesh>
      {/* Springs */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const x = Math.cos(angle) * 0.7
        const z = Math.sin(angle) * 0.7
        return (
          <mesh key={i} position={[x, -0.2, z]} castShadow>
            <cylinderGeometry args={[0.03, 0.03, 0.15, 8]} />
            <meshStandardMaterial color="#888" metalness={0.9} roughness={0.1} />
          </mesh>
        )
      })}
      {/* Jumping figure */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#4ecdc4" />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.3, 8, 16]} />
        <meshStandardMaterial color="#4ecdc4" />
      </mesh>
    </group>
  )
}

function PoolModel() {
  return (
    <group>
      {/* Pool */}
      <mesh position={[0, -0.3, 0]} receiveShadow>
        <boxGeometry args={[1.5, 0.4, 1]} />
        <meshStandardMaterial color="#4ecdc4" transparent opacity={0.6} />
      </mesh>
      {/* Pool edge */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.6, 0.05, 1.1]} />
        <meshStandardMaterial color="#ddd" />
      </mesh>
      {/* Lane dividers */}
      {[-0.3, 0, 0.3].map((z, i) => (
        <mesh key={i} position={[0, -0.2, z]}>
          <cylinderGeometry args={[0.02, 0.02, 1.5, 8]} rotation={[0, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#ff6b35" />
        </mesh>
      ))}
      {/* Swimmer */}
      <mesh position={[0.3, -0.15, 0]} castShadow>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ffe66d" />
      </mesh>
    </group>
  )
}

function SkiModel() {
  return (
    <group>
      {/* Mountain */}
      <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
        <coneGeometry args={[1, 1.5, 4]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      {/* Ski slope */}
      <mesh position={[0.3, 0, 0.3]} rotation={[-0.5, 0, -0.3]}>
        <planeGeometry args={[0.8, 1.2]} />
        <meshStandardMaterial color="#e8f4f8" />
      </mesh>
      {/* Skier */}
      <mesh position={[0.4, 0.2, 0.4]} castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ff6b35" />
      </mesh>
      <mesh position={[0.4, 0.05, 0.4]} castShadow>
        <capsuleGeometry args={[0.06, 0.15, 8, 16]} />
        <meshStandardMaterial color="#ff6b35" />
      </mesh>
      {/* Skis */}
      <mesh position={[0.35, -0.05, 0.4]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[0.05, 0.3, 0.02]} />
        <meshStandardMaterial color="#4ecdc4" />
      </mesh>
      <mesh position={[0.45, -0.05, 0.4]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[0.05, 0.3, 0.02]} />
        <meshStandardMaterial color="#4ecdc4" />
      </mesh>
    </group>
  )
}

function EventModel() {
  return (
    <group>
      {/* Stadium */}
      <mesh position={[0, -0.2, 0]} castShadow>
        <cylinderGeometry args={[0.8, 0.9, 0.6, 32, 1, true]} />
        <meshStandardMaterial color="#ddd" side={2} />
      </mesh>
      {/* Field */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.02, 32]} />
        <meshStandardMaterial color="#4ecdc4" />
      </mesh>
      {/* Scoreboard */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.6, 0.3, 0.05]} />
        <meshStandardMaterial color="#333" emissive="#ff6b35" emissiveIntensity={0.5} />
      </mesh>
      {/* Flags */}
      {[-0.6, 0.6].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
            <meshStandardMaterial color="#888" />
          </mesh>
          <mesh position={[0.1, 0.5, 0]} castShadow>
            <boxGeometry args={[0.2, 0.15, 0.02]} />
            <meshStandardMaterial color="#ff6b35" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function FacilityModel({ type }: { type: FacilityType }) {
  switch (type) {
    case "gymnasium":
      return <GymModel />
    case "park":
      return <ParkModel />
    case "pool":
      return <PoolModel />
    case "ski":
      return <SkiModel />
    case "event":
      return <EventModel />
    default:
      return <GymModel />
  }
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#4ecdc4" wireframe />
    </mesh>
  )
}

export function Facility3DViewer({ facilityType, facilityName }: Facility3DViewerProps) {
  return (
    <div className="w-full h-[400px] rounded-lg overflow-hidden bg-gradient-to-b from-sky-100 to-sky-50 border shadow-lg">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[2, 1.5, 2]} />
        <OrbitControls
          enablePan={false}
          minDistance={2}
          maxDistance={5}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2}
        />

        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />

        {/* Environment */}
        <Environment preset="sunset" />

        {/* Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.7, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#e8f4f8" />
        </mesh>

        {/* 3D Model */}
        <Suspense fallback={<LoadingFallback />}>
          <FacilityModel type={facilityType} />
        </Suspense>

        {/* Facility name in 3D */}
        <Center position={[0, -0.9, 0]}>
          <Text3D font="/fonts/Geist_Bold.json" size={0.15} height={0.05} curveSegments={12}>
            {facilityName}
            <meshStandardMaterial color="#ff6b35" />
          </Text3D>
        </Center>
      </Canvas>

      <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
        ドラッグで回転 | スクロールでズーム
      </div>
    </div>
  )
}
