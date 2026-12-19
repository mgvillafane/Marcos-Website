import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import modelUrl from './src/public/models/tp-c2.glb?url'

function Model() {
  const { scene } = useGLTF(modelUrl)
  // The file stores screen colors where glTF expects linear ones; convert each material once.
  scene.traverse(({ material }) => {
    if (!material || material.userData.converted) return
    material.userData.converted = true
    material.color.convertSRGBToLinear()
  })
  return <primitive object={scene} scale={1} />
}

export default function ModelViewer() {
  return (
    <Canvas camera={{ position: [10, 50, 50], fov: 100 }}>
      <ambientLight intensity={1.6} />
      <directionalLight position={[10, 10, 10]} intensity={2.6} />
      <Suspense fallback={null}>
        <Model />
      </Suspense>
      <OrbitControls />
    </Canvas>
  )
}
