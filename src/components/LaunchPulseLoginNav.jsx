"use client";
import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export default function LaunchPulseLoginNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white border-b border-gray-200">
      {/* Top Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center h-9 text-xs space-x-4">
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Help
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">LaunchPulse</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <nav className="flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                Home
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                Getting Started
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                Docs
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
                Contact
              </a>
            </nav>
            
            {/* Auth Buttons */}
            <div className="flex items-center space-x-3">
              <button 
                className="px-6 py-2 text-gray-700 hover:text-gray-900 font-medium transition-all duration-300 hover:bg-gray-100 rounded-full"
                style={{
                  transform: 'perspective(1000px) rotateX(0deg)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                }}
              >
                Login
              </button>
              <button 
                className="px-6 py-2 bg-gray-900 text-white rounded-full font-medium transition-all duration-300"
                style={{
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  transform: 'perspective(1000px) rotateX(0deg)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
                  e.currentTarget.style.backgroundColor = '#1f2937';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                  e.currentTarget.style.backgroundColor = '#111827';
                }}
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
            <a href="/" className="block text-gray-700 hover:text-gray-900 py-2 font-medium">
              Home
            </a>
            <a href="#" className="block text-gray-700 hover:text-gray-900 py-2 font-medium">
              Getting Started
            </a>
            <a href="#" className="block text-gray-700 hover:text-gray-900 py-2 font-medium">
              Docs
            </a>
            <a href="#" className="block text-gray-700 hover:text-gray-900 py-2 font-medium">
              Contact
            </a>
            
            {/* Mobile Auth Buttons */}
            <div className="pt-3 border-t border-gray-200 space-y-3">
              <button 
                className="w-full px-6 py-3 text-gray-700 font-medium transition-all duration-300 bg-gray-100 hover:bg-gray-200 rounded-full"
                style={{
                  transform: 'perspective(1000px) rotateX(0deg)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                }}
              >
                Login
              </button>
              <button 
                className="w-full px-6 py-3 bg-gray-900 text-white rounded-full font-medium transition-all duration-300"
                style={{
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  transform: 'perspective(1000px) rotateX(0deg)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
                  e.currentTarget.style.backgroundColor = '#1f2937';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                  e.currentTarget.style.backgroundColor = '#111827';
                }}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}