"use client";
import React, { useState } from 'react';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Sparkles,
  ArrowRight,
  Chrome,
  Github,
  Linkedin,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  Lightbulb
} from 'lucide-react';
// kk for debug 
export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const benefits = [
    { icon: Lightbulb, text: 'AI-Powered Evaluations' },
    { icon: BarChart3, text: 'Market Simulations' },
    { icon: TrendingUp, text: 'Trend Forecasting' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  return (
    <div className="min-h-screen relative bg-white overflow-hidden flex items-center justify-center">
      {/* Background - Same as Hero */}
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding & Benefits */}
          <div className="hidden lg:block space-y-8">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Sparkles className="w-10 h-10 text-blue-600" />
              <span className="text-3xl font-bold text-gray-900">LaunchPulse</span>
            </div>

            {/* Heading */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Validate Your Ideas
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  With AI Power
                </span>
              </h1>
              <p className="text-lg text-gray-600">
                Join thousands of entrepreneurs who trust LaunchPulse to validate their business ideas before launch.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              {benefits.map((benefit, idx) => (
                <div 
                  key={idx}
                  className="flex items-center space-x-4 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 transition-all duration-300"
                  style={{
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    transform: 'perspective(1000px) rotateX(0deg)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-4px) translateX(8px)';
                    e.currentTarget.style.boxShadow = '0 12px 25px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0) translateX(0)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
                  }}
                >
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <benefit.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-gray-900 font-semibold">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-gray-900">10K+</p>
                <p className="text-sm text-gray-600">Active Users</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">92%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">50+</p>
                <p className="text-sm text-gray-600">Industries</p>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div 
            className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200 p-8 md:p-10"
            style={{
              boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
              transform: 'perspective(1000px) rotateX(0deg)'
            }}
          >
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center space-x-2 mb-8">
              <Sparkles className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">LaunchPulse</span>
            </div>

            {/* Form Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {isLogin ? 'Welcome Back' : 'Get Started'}
              </h2>
              <p className="text-gray-600">
                {isLogin ? 'Sign in to your account' : 'Create your account'}
              </p>
            </div>

            {/* Social Login */}
            <div className="space-y-3 mb-8">
              {[
                { icon: Chrome, text: 'Continue with Google', color: 'hover:bg-red-50' },
                { icon: Github, text: 'Continue with GitHub', color: 'hover:bg-gray-800 hover:text-white' },
                { icon: Linkedin, text: 'Continue with LinkedIn', color: 'hover:bg-blue-700 hover:text-white' }
              ].map((social, idx) => (
                <button
                  key={idx}
                  className={`w-full flex items-center justify-center space-x-3 px-6 py-3 bg-white border-2 border-gray-200 rounded-full font-medium text-gray-700 transition-all duration-300 ${social.color}`}
                  style={{
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                    transform: 'perspective(1000px) rotateX(0deg)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                  }}
                >
                  <social.icon className="w-5 h-5" />
                  <span>{social.text}</span>
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or continue with email</span>
              </div>
            </div>

            {/* Login Form */}
            <div className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div 
                  className="relative"
                  style={{
                    transform: 'perspective(1000px) rotateX(0deg)'
                  }}
                >
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    onFocus={(e) => {
                      e.currentTarget.parentElement.style.transform = 'perspective(1000px) rotateX(-3deg)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.parentElement.style.transform = 'perspective(1000px) rotateX(0deg)';
                    }}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div 
                  className="relative"
                  style={{
                    transform: 'perspective(1000px) rotateX(0deg)'
                  }}
                >
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    onFocus={(e) => {
                      e.currentTarget.parentElement.style.transform = 'perspective(1000px) rotateX(-3deg)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.parentElement.style.transform = 'perspective(1000px) rotateX(0deg)';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              {isLogin && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-600" />
                    <span className="text-gray-700">Remember me</span>
                  </label>
                  <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                    Forgot password?
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="group w-full px-8 py-4 bg-gray-900 text-white rounded-full font-semibold flex items-center justify-center space-x-2 transition-all duration-300 mt-6"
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
                <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>

            {/* Toggle Form */}
            <div className="text-center mt-6">
              <p className="text-gray-600">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>

            {/* Terms */}
            <p className="text-xs text-center text-gray-500 mt-6">
              By continuing, you agree to our{' '}
              <a href="#" className="text-blue-600 hover:underline">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}