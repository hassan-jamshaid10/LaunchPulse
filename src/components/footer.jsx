'use client'
import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Box, Torus, Octahedron, Icosahedron, Dodecahedron } from '@react-three/drei'
import * as THREE from 'three'

// Ultra-Futuristic 3D Geometric Shapes Component
const GeometricShapes = () => {
  const boxRef = useRef()
  const sphereRef = useRef()
  const torusRef = useRef()
  const octahedronRef = useRef()
  const icosahedronRef = useRef()
  const dodecahedronRef = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    if (boxRef.current) {
      boxRef.current.rotation.x = time * 0.4
      boxRef.current.rotation.y = time * 0.3
      boxRef.current.position.y = Math.sin(time * 0.6) * 0.4
    }
    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(time * 1.2) * 0.5
      sphereRef.current.rotation.x = time * 0.6
      sphereRef.current.rotation.z = time * 0.4
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = time * 0.3
      torusRef.current.rotation.z = time * 0.5
      torusRef.current.position.y = Math.cos(time * 0.8) * 0.3
    }
    if (octahedronRef.current) {
      octahedronRef.current.rotation.x = time * 0.4
      octahedronRef.current.rotation.y = time * 0.5
      octahedronRef.current.position.y = Math.sin(time * 1.1) * 0.4
    }
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.x = time * 0.3
      icosahedronRef.current.rotation.y = time * 0.8
      icosahedronRef.current.position.y = Math.cos(time * 0.7) * 0.35
    }
    if (dodecahedronRef.current) {
      dodecahedronRef.current.rotation.x = time * 0.5
      dodecahedronRef.current.rotation.y = time * 0.2
      dodecahedronRef.current.position.y = Math.sin(time * 1.3) * 0.3
    }
  })

  return (
    <>
      <Box ref={boxRef} position={[-1.5, 0, 0]} args={[0.12, 0.12, 0.12]}>
        <meshStandardMaterial 
          color="#3b82f6" 
          emissive="#3b82f6" 
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.3}
        />
      </Box>
      <Sphere ref={sphereRef} position={[1.5, 0, 0]} args={[0.1, 32, 32]}>
        <meshStandardMaterial 
          color="#8b5cf6" 
          emissive="#8b5cf6" 
          emissiveIntensity={0.3}
          metalness={0.7}
          roughness={0.4}
        />
      </Sphere>
      <Torus ref={torusRef} position={[0, 0, 0]} args={[0.15, 0.05, 16, 32]}>
        <meshStandardMaterial 
          color="#06b6d4" 
          emissive="#06b6d4" 
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.5}
        />
      </Torus>
      <Octahedron ref={octahedronRef} position={[-0.8, 0, 0]} args={[0.06]}>
        <meshStandardMaterial 
          color="#10b981" 
          emissive="#10b981" 
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={0.6}
        />
      </Octahedron>
      <Icosahedron ref={icosahedronRef} position={[0.8, 0, 0]} args={[0.05]}>
        <meshStandardMaterial 
          color="#f59e0b" 
          emissive="#f59e0b" 
          emissiveIntensity={0.3}
          metalness={0.4}
          roughness={0.7}
        />
      </Icosahedron>
      <Dodecahedron ref={dodecahedronRef} position={[0, 0, 0]} args={[0.06]}>
        <meshStandardMaterial 
          color="#ef4444" 
          emissive="#ef4444" 
          emissiveIntensity={0.3}
          metalness={0.3}
          roughness={0.8}
        />
      </Dodecahedron>
    </>
  )
}

// Professional Social Media Icon Component
const SocialIcon = ({ children, href, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.a
      href={href}
      className="relative p-3 rounded-full bg-gray-800/50 hover:bg-gray-700/50 transition-colors duration-300 border border-gray-700/50 hover-lift"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.1, y: -4 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="text-gray-300 hover:text-white transition-colors duration-300 relative z-10"
        animate={{
          color: isHovered ? "#ffffff" : "#d1d5db",
        }}
      >
        {children}
      </motion.div>
      
      {/* Subtle glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  )
}

// Professional Footer Link Component
const FooterLink = ({ children, href, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.a
      href={href}
      className="text-gray-400 hover:text-white transition-colors duration-300 relative hover-lift"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      whileHover={{ x: 4, y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.span
        className="relative z-10"
        animate={{
          color: isHovered ? "#ffffff" : "#9ca3af",
        }}
      >
        {children}
      </motion.span>
      
      {/* Clean underline */}
      <motion.div
        className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600"
        initial={{ width: 0 }}
        animate={{ width: isHovered ? "100%" : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </motion.a>
  )
}

// Main Footer Component
const Footer = () => {
  const { scrollY } = useScroll()
  const footerY = useTransform(scrollY, [0, 200], [0, 50])
  const footerOpacity = useTransform(scrollY, [0, 200], [1, 0.9])

  return (
    <motion.footer
      className="relative bg-black border-t border-gray-800/50 overflow-hidden"
      style={{ y: footerY, opacity: footerOpacity }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Animated Background Effects */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-0 right-1/3 w-64 h-64 bg-gradient-to-r from-pink-500/5 to-yellow-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 w-80 h-80 bg-gradient-to-r from-green-500/5 to-blue-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, 40, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="text-3xl font-bold text-white mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Launch
              </span>
              <span className="text-white ml-2">Pulse</span>
            </motion.div>
            <p className="text-gray-400 mb-6 max-w-md">
              Building the future with cutting-edge technology and innovative solutions. 
              We create digital experiences that push the boundaries of what's possible.
            </p>
            
            {/* Professional 3D Elements Container */}
            <div className="w-36 h-20 mb-6">
              <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[2, 2, 2]} intensity={1.0} color="#3b82f6" />
                <pointLight position={[-2, -2, 2]} intensity={0.8} color="#8b5cf6" />
                <GeometricShapes />
              </Canvas>
            </div>

            {/* Social Media Links */}
            <div className="flex space-x-4">
              <SocialIcon href="#" delay={0.1}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" delay={0.2}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" delay={0.3}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" delay={0.4}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </SocialIcon>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <div className="space-y-3">
              <FooterLink href="#home" delay={0.2}>Home</FooterLink>
              <FooterLink href="#about" delay={0.3}>About</FooterLink>
              <FooterLink href="#services" delay={0.4}>Services</FooterLink>
              <FooterLink href="#portfolio" delay={0.5}>Portfolio</FooterLink>
              <FooterLink href="#contact" delay={0.6}>Contact</FooterLink>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <div className="space-y-3">
              <motion.p
                className="text-gray-400"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                hello@nexus.dev
              </motion.p>
              <motion.p
                className="text-gray-400"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                +1 (555) 123-4567
              </motion.p>
              <motion.p
                className="text-gray-400"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                San Francisco, CA
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-gray-800/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.p
            className="text-gray-400 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            © 2024 Launch Pulse. All rights reserved.
          </motion.p>
          <motion.div
            className="flex space-x-6 mt-4 md:mt-0"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <FooterLink href="#privacy" delay={0.6}>Privacy Policy</FooterLink>
            <FooterLink href="#terms" delay={0.7}>Terms of Service</FooterLink>
          </motion.div>
        </motion.div>
    </div>
    </motion.footer>
  )
}

export default Footer
