"use client";
import React, { useState } from 'react';
import { Search, Menu, X, TrendingUp, BarChart3, Lightbulb, Sparkles, User } from 'lucide-react';

export default function LaunchPulseNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);

  return (
    <div className="w-full bg-white border-b border-gray-200">
      {/* Top Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center h-9 text-xs space-x-4">
            {/* <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Find an Advisor
            </a> */}
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Help
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Join Us
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Sign In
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
          <nav className="hidden lg:flex items-center space-x-6">
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors flex items-center space-x-1">
              <Lightbulb className="w-4 h-4" />
              <span>Evaluate</span>
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors flex items-center space-x-1">
              <BarChart3 className="w-4 h-4" />
              <span>Simulator</span>
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors flex items-center space-x-1">
              <TrendingUp className="w-4 h-4" />
              <span>Trends</span>
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Industries
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Protocols
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Insights
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Pricing
            </a>
          </nav>

         
          <div className="flex items-center space-x-4">
          
            <div className={`hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 transition-all ${searchFocus ? 'ring-2 ring-blue-500' : ''}`}>
              <Search className="w-4 h-4 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search ideas, trends..."
                className="bg-transparent outline-none text-sm w-40 lg:w-48"
                onFocus={() => setSearchFocus(true)}
                onBlur={() => setSearchFocus(false)}
              />
            </div>

            <button className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5 text-gray-700" />
            </button>

          
            <button className="hidden md:block p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User className="w-5 h-5 text-gray-700" />
            </button>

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
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
            <a href="#" className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 py-2">
              <Lightbulb className="w-5 h-5" />
              <span className="font-medium">Evaluate</span>
            </a>
            <a href="#" className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 py-2">
              <BarChart3 className="w-5 h-5" />
              <span className="font-medium">Simulator</span>
            </a>
            <a href="#" className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 py-2">
              <TrendingUp className="w-5 h-5" />
              <span className="font-medium">Trends</span>
            </a>
            <a href="#" className="block text-gray-700 hover:text-gray-900 py-2 font-medium">
              Industries
            </a>
            <a href="#" className="block text-gray-700 hover:text-gray-900 py-2 font-medium">
              Protocols
            </a>
            <a href="#" className="block text-gray-700 hover:text-gray-900 py-2 font-medium">
              Insights
            </a>
            <a href="#" className="block text-gray-700 hover:text-gray-900 py-2 font-medium">
              Pricing
            </a>
            <div className="pt-3 border-t border-gray-200">
              <a href="#" className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 py-2">
                <User className="w-5 h-5" />
                <span>My Account</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}