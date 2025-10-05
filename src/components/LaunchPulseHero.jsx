"use client";
import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  BarChart3, 
  Lightbulb,
  ArrowRight,
  Play,
  CheckCircle2,
  Zap,
  Target,
  Rocket,
  Brain,
  LineChart,
  PieChart
} from 'lucide-react';

export default function LaunchPulseHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeMetric, setActiveMetric] = useState(0);

  const metrics = [
    { value: '92%', label: 'Market Fit', color: 'from-blue-500 to-blue-600' },
    { value: '88%', label: 'Growth Rate', color: 'from-purple-500 to-purple-600' },
    { value: '95%', label: 'Innovation', color: 'from-green-500 to-green-600' }
  ];

  const companies = [
    'Shark Tank', 'Y Combinator', 'TechStars', '500 Startups', 'Sequoia'
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth - 0.5) * 2, 
        y: (e.clientY / window.innerHeight - 0.5) * 2 
      });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const metricInterval = setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % metrics.length);
    }, 3000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(metricInterval);
    };
  }, []);

  return (
    <div className="relative bg-white overflow-hidden min-h-screen flex items-center">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #e5e7eb 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div 
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200/50"
              style={{
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                transform: 'perspective(1000px) rotateX(0deg)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(-8deg) translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
              }}
            >
              <div className="relative">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <div className="absolute inset-0 bg-blue-600 blur-md opacity-30 animate-pulse"></div>
              </div>
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Powered by Advanced AI Models
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.1]">
                Turn Your
                <span className="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Ideas Into Reality
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Validate your startup with AI-powered market analysis, success predictions, and real-time simulations. Make data-driven decisions before you launch.
              </p>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Brain, label: 'AI Analysis', color: 'bg-blue-100 text-blue-600' },
                { icon: LineChart, label: 'Predictions', color: 'bg-purple-100 text-purple-600' },
                { icon: PieChart, label: 'Insights', color: 'bg-green-100 text-green-600' }
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center p-4 bg-white rounded-2xl border border-gray-200 transition-all duration-300 hover:shadow-xl"
                  style={{
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                    transform: 'perspective(1000px) rotateX(0deg)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(-10deg) translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
                  }}
                >
                  <div className={`p-3 ${feature.color} rounded-xl mb-2`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{feature.label}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                className="group relative px-8 py-4 bg-gray-900 text-white rounded-full font-semibold overflow-hidden transition-all duration-300"
                style={{
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  transform: 'perspective(1000px) rotateX(0deg)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(-8deg) translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                }}
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>Get Started Free</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              <button 
                className="group px-8 py-4 bg-white text-gray-900 rounded-full font-semibold border-2 border-gray-900 flex items-center justify-center space-x-2 transition-all duration-300"
                style={{
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                  transform: 'perspective(1000px) rotateX(0deg)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(-8deg) translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                }}
              >
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Trust Badge */}
            <div className="pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-3">Trusted by data from</p>
              <div className="flex flex-wrap gap-6 items-center">
                {companies.map((company, idx) => (
                  <span key={idx} className="text-sm font-semibold text-gray-400 hover:text-gray-900 transition-colors">
                    {company}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Visual Section */}
          <div className="relative h-[600px] hidden lg:block">
            {/* Main Dashboard */}
            <div 
              className="relative w-full h-full flex items-center justify-center"
              style={{
                transform: `perspective(1200px) rotateY(${mousePosition.x * 5}deg) rotateX(${-mousePosition.y * 5}deg)`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              {/* Center Card */}
              <div 
                className="relative w-80 bg-white rounded-3xl shadow-2xl border border-gray-200 p-8 z-20"
                style={{
                  boxShadow: '0 30px 60px rgba(0,0,0,0.2)',
                }}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">Success Rate</h3>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-gray-500">Live</span>
                    </div>
                  </div>

                  {/* Circular Progress */}
                  <div className="relative w-48 h-48 mx-auto">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="#e5e7eb"
                        strokeWidth="12"
                        fill="none"
                      />
                      <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="url(#gradient)"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={`${metrics[activeMetric].value.replace('%', '') * 5.53} 553`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {metrics[activeMetric].value}
                      </span>
                      <span className="text-sm text-gray-500 mt-1">{metrics[activeMetric].label}</span>
                    </div>
                  </div>

                  {/* Metrics List */}
                  <div className="space-y-3">
                    {metrics.map((metric, idx) => (
                      <div 
                        key={idx}
                        className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                          activeMetric === idx ? 'bg-gradient-to-r from-blue-50 to-purple-50' : 'bg-gray-50'
                        }`}
                        onClick={() => setActiveMetric(idx)}
                      >
                        <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                        <span className="text-sm font-bold text-gray-900">{metric.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div 
                className="absolute top-10 -left-10 w-48 bg-white rounded-2xl shadow-xl border border-gray-200 p-4"
                style={{
                  boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
                  animation: 'float 3s ease-in-out infinite'
                }}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Rocket className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Tech Startup</p>
                    <p className="text-sm font-bold text-gray-900">10,234</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-green-600 font-semibold">+23% this month</span>
                </div>
              </div>

              <div 
                className="absolute bottom-10 -right-10 w-48 bg-white rounded-2xl shadow-xl border border-gray-200 p-4"
                style={{
                  boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '1s'
                }}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Target className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Market Size</p>
                    <p className="text-sm font-bold text-gray-900">$2.4B</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-purple-600" />
                  <span className="text-xs text-purple-600 font-semibold">Growing fast</span>
                </div>
              </div>

              <style>{`
                @keyframes float {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-20px); }
                }
              `}</style>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}