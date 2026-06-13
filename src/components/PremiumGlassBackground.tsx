'use client'

import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'

export default function PremiumGlassBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    // 1. Scene setup
    const scene = new THREE.Scene()

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.set(3, 1.5, 4)
    camera.lookAt(0, 0, 0)

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // Capped for performance
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    // 4. Lighting System
    const ambientLight = new THREE.AmbientLight(0x404060, 0.5)
    scene.add(ambientLight)

    const mainLight = new THREE.DirectionalLight(0xffffff, 50)

    mainLight.shadow.mapSize.width = 1024
    mainLight.shadow.mapSize.height = 1024
    scene.add(mainLight)

    const fillLight = new THREE.PointLight(0xc8daff, 0.4)
    fillLight.position.set(0, -2, 0)
    scene.add(fillLight)

    const rimLight = new THREE.PointLight(0xffddbb, 0.6)
    rimLight.position.set(-2, 3, -3)
    scene.add(rimLight)

    const backLight = new THREE.PointLight(0x88aaff, 0.45)
    backLight.position.set(0, 1, -3)
    scene.add(backLight)

    const accentLight1 = new THREE.PointLight(0xff66aa, 0.35)
    accentLight1.position.set(2, 1.5, 2)
    scene.add(accentLight1)

    const accentLight2 = new THREE.PointLight(0x44ffcc, 0.3)
    accentLight2.position.set(-1.5, 2, 1.5)
    scene.add(accentLight2)

    // 5. Create infinity loop geometry
    const points: THREE.Vector3[] = []
    const segments = 200

    for (let i = 0; i <= segments; i++) {
      const t = i / segments
      const angle = t * Math.PI * 2

      const a = 2.2
      const denom = 1 + Math.pow(Math.cos(angle), 2)
      const x = (a * Math.sin(angle)) / denom
      const z = (a * Math.sin(angle) * Math.cos(angle)) / denom
      const y = Math.sin(angle * 2) * 0.35

      points.push(new THREE.Vector3(x, y * 0.8, z))
    }

    const curve = new THREE.CatmullRomCurve3(points)
    curve.curveType = 'centripetal'
    curve.closed = true

    const tubularSegments = 300
    const radius = 0.12
    const radialSegments = 32

    const geometry = new THREE.TubeGeometry(
      curve,
      tubularSegments,
      radius,
      radialSegments,
      true
    )

    // 6. Enhanced glass material
    const material = new THREE.MeshPhysicalMaterial({
      // color: 0x88aaff,
      metalness: 0.95,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.6,
      transparent: true,
      opacity: 0.85,
      emissive: 0x111111,
      emissiveIntensity: 0.1,
      side: THREE.DoubleSide,
    })

    const loop = new THREE.Mesh(geometry, material)
    loop.castShadow = true
    loop.receiveShadow = true
    scene.add(loop)

    // 7. Create holographic particles
    const particleCount = 1500
    const particlePositions = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      const radiusBound = 4.5
      const angle = Math.random() * Math.PI * 2
      const r = radiusBound * 0.8

      particlePositions[i * 3] = Math.cos(angle) * r + (Math.random() - 0.5) * 2
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 3.5
      particlePositions[i * 3 + 2] = Math.sin(angle) * r + (Math.random() - 0.5) * 2

      const colorChoice = Math.random()
      if (colorChoice < 0.33) {
        particleColors[i * 3] = 0.4 + Math.random() * 0.3
        particleColors[i * 3 + 1] = 0.3 + Math.random() * 0.4
        particleColors[i * 3 + 2] = 0.7 + Math.random() * 0.3
      } else if (colorChoice < 0.66) {
        particleColors[i * 3] = 0.6 + Math.random() * 0.3
        particleColors[i * 3 + 1] = 0.4 + Math.random() * 0.4
        particleColors[i * 3 + 2] = 0.5 + Math.random() * 0.4
      } else {
        particleColors[i * 3] = 0.3 + Math.random() * 0.4
        particleColors[i * 3 + 1] = 0.6 + Math.random() * 0.3
        particleColors[i * 3 + 2] = 0.7 + Math.random() * 0.3
      }
    }

    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3))

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.018,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // 8. Shadow catcher
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({
        transparent: true,
        opacity: 0.3,
        color: 0x000000,
        side: THREE.DoubleSide,
      })
    )
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -1.2
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    // Subtle grid helper
    const gridHelper = new THREE.GridHelper(14, 20, 0x9ca3af, 0xd1d5db)
    gridHelper.position.y = -1.15
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.transparent = true
        m.opacity = 0.5
      })
    } else {
      gridHelper.material.transparent = true
      gridHelper.material.opacity = 0.5
    }
    gridHelper.position.y = -1.15
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.transparent = true
        m.opacity = 0.2
      })
    } else {
      gridHelper.material.transparent = true
      gridHelper.material.opacity = 0.2
    }
    scene.add(gridHelper)

    // 9. Animation State
    let time = 0
    let lastTime = performance.now()
    let hueShift = 0
    let colorRafId: number
    let animRafId: number

    const animateColors = () => {
      hueShift += 0.004
      const r = 0.5 + Math.sin(hueShift) * 0.2
      const g = 0.4 + Math.sin(hueShift + 2) * 0.3
      const b = 0.7 + Math.sin(hueShift + 4) * 0.3

      material.color.setRGB(r, g, b)
      accentLight1.intensity = 0.35 + Math.sin(hueShift * 2) * 0.15
      accentLight2.intensity = 0.3 + Math.cos(hueShift * 2.5) * 0.15

      colorRafId = requestAnimationFrame(animateColors)
    }

   

    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // 10. Main Animation Frame Loop
    const animate = () => {
      const now = performance.now()
      const delta = Math.min(0.033, (now - lastTime) / 1000)
      lastTime = now
      time += delta

      // Loop Rotations
      loop.rotation.y = Math.sin(time * 0.7) * 0.1
      loop.rotation.x = Math.sin(time * 1.0) * 0.07
      loop.rotation.z = Math.sin(time * 0.5) * 0.04

      // Particle system physics
      particles.rotation.y = time * 0.2
      particles.rotation.x = Math.sin(time * 0.3) * 0.15
      particles.rotation.z += 0.005

      // Camera positions
      camera.position.x += (3 - camera.position.x) * 0.05
      camera.position.y += (1.5 - camera.position.y) * 0.05
      camera.lookAt(0, 0, 0)

      // Dynamic light movement
      accentLight1.position.x = 2 + Math.sin(time * 1.2) * 0.5
      accentLight1.position.z = 2 + Math.cos(time * 1.5) * 0.5
      accentLight2.position.x = -1.5 + Math.sin(time * 1.8) * 0.4
      accentLight2.position.z = 1.5 + Math.cos(time * 1.3) * 0.6

      renderer.render(scene, camera)
      animRafId = requestAnimationFrame(animate)
    }

    // Initialize animation streams
    animateColors()
    animate()

    // 11. Cleanup Lifecycle on component unmount
    return () => {
      cancelAnimationFrame(colorRafId)
      cancelAnimationFrame(animRafId)
      window.removeEventListener('resize', handleResize)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      // Dispose materials & geometries to clear memory
      geometry.dispose()
      material.dispose()
      particleGeometry.dispose()
      particleMaterial.dispose()
      shadowPlane.geometry.dispose()
      if (Array.isArray(shadowPlane.material)) {
        shadowPlane.material.forEach((m) => m.dispose())
      } else {
        shadowPlane.material.dispose()
      }
      gridHelper.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      id="canvas-container"
      style={{
        position: 'absolute',
        top: -170,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}