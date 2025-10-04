'use client'
import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Box, Torus, Octahedron, Icosahedron } from '@react-three/drei'
import * as THREE from 'three'

// Advanced 3D Floating Elements Component
const FloatingElements = () => {
  const meshRef = useRef()
  const sphereRef = useRef()
  const torusRef = useRef()
  const octahedronRef = useRef()
  const icosahedronRef = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.3
      meshRef.current.rotation.y = time * 0.4
      meshRef.current.position.y = Math.sin(time * 0.8) * 0.3
    }
    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(time * 1.2) * 0.4
      sphereRef.current.rotation.x = time * 0.5
      sphereRef.current.rotation.z = time * 0.3
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = time * 0.4
      torusRef.current.rotation.z = time * 0.6
      torusRef.current.position.y = Math.cos(time * 0.6) * 0.2
    }
    if (octahedronRef.current) {
      octahedronRef.current.rotation.x = time * 0.5
      octahedronRef.current.rotation.y = time * 0.3
      octahedronRef.current.position.y = Math.sin(time * 1.5) * 0.3
    }
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.x = time * 0.2
      icosahedronRef.current.rotation.y = time * 0.7
      icosahedronRef.current.position.y = Math.cos(time * 0.9) * 0.25
    }
  })

  return (
    <>
      <Box ref={meshRef} position={[-1.5, 0, 0]} args={[0.15, 0.15, 0.15]}>
        <meshStandardMaterial 
          color="#3b82f6" 
          emissive="#3b82f6" 
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.3}
        />
      </Box>
      <Sphere ref={sphereRef} position={[1.5, 0, 0]} args={[0.12, 32, 32]}>
        <meshStandardMaterial 
          color="#8b5cf6" 
          emissive="#8b5cf6" 
          emissiveIntensity={0.2}
          metalness={0.7}
          roughness={0.4}
        />
      </Sphere>
      <Torus ref={torusRef} position={[0, 0, 0]} args={[0.2, 0.06, 16, 32]}>
        <meshStandardMaterial 
          color="#06b6d4" 
          emissive="#06b6d4" 
          emissiveIntensity={0.2}
          metalness={0.6}
          roughness={0.5}
        />
      </Torus>
      <Octahedron ref={octahedronRef} position={[-0.8, 0, 0]} args={[0.08]}>
        <meshStandardMaterial 
          color="#10b981" 
          emissive="#10b981" 
          emissiveIntensity={0.2}
          metalness={0.5}
          roughness={0.6}
        />
      </Octahedron>
      <Icosahedron ref={icosahedronRef} position={[0.8, 0, 0]} args={[0.06]}>
        <meshStandardMaterial 
          color="#f59e0b" 
          emissive="#f59e0b" 
          emissiveIntensity={0.2}
          metalness={0.4}
          roughness={0.7}
        />
      </Icosahedron>
    </>
  )
}

// Professional Animated Logo Component
const AnimatedLogo = () => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        className="text-2xl font-bold text-white"
        animate={{
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          Launch
        </span>
        <span className="text-white ml-2">Pulse</span>
      </motion.div>
      
      {/* Subtle glow effect */}
      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-lg blur-sm"
        animate={{
          opacity: isHovered ? 0.6 : 0.2,
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  )
}

// Professional Navigation Item Component
const NavItem = ({ children, href = "#" }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.a
      href={href}
      className="relative px-4 py-2 text-gray-300 hover:text-white transition-colors duration-300 hover-lift"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.span
        className="relative z-10 font-medium"
        animate={{
          color: isHovered ? "#ffffff" : "#d1d5db",
        }}
      >
        {children}
      </motion.span>
      
      {/* Clean underline */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600"
        initial={{ width: 0 }}
        animate={{ width: isHovered ? "100%" : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </motion.a>
  )
}

// Main Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const headerY = useTransform(scrollY, [0, 100], [0, -50])
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.8])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-gray-800/50"
      style={{ y: headerY, opacity: headerOpacity }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <AnimatedLogo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavItem href="#home">Home</NavItem>
            <NavItem href="#about">About</NavItem>
            <NavItem href="#services">Services</NavItem>
            <NavItem href="#portfolio">Portfolio</NavItem>
            <NavItem href="#contact">Contact</NavItem>
          </nav>

          {/* Professional 3D Elements Container */}
          <div className="hidden lg:block w-32 h-16">
            <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[2, 2, 2]} intensity={0.8} color="#3b82f6" />
              <pointLight position={[-2, -2, 2]} intensity={0.6} color="#8b5cf6" />
              <FloatingElements />
            </Canvas>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              className="w-6 h-0.5 bg-white block mb-1"
              animate={{
                rotate: isMenuOpen ? 45 : 0,
                y: isMenuOpen ? 6 : 0,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="w-6 h-0.5 bg-white block"
              animate={{
                opacity: isMenuOpen ? 0 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="w-6 h-0.5 bg-white block mt-1"
              animate={{
                rotate: isMenuOpen ? -45 : 0,
                y: isMenuOpen ? -6 : 0,
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className="md:hidden overflow-hidden"
          initial={false}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <nav className="flex flex-col space-y-4 py-4">
            <NavItem href="#home">Home</NavItem>
            <NavItem href="#about">About</NavItem>
            <NavItem href="#services">Services</NavItem>
            <NavItem href="#portfolio">Portfolio</NavItem>
            <NavItem href="#contact">Contact</NavItem>
          </nav>
        </motion.div>
      </div>

      {/* Animated Background Effects */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-0 right-1/4 w-64 h-64 bg-gradient-to-r from-pink-500/10 to-yellow-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
    </div>
    </motion.header>
  )
}

export default Header
