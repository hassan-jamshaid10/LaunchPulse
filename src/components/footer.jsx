"use client";
import React, { useState } from 'react';
import { 
  Sparkles, 
  Mail, 
  MapPin, 
  Phone, 
  Twitter, 
  Linkedin, 
  Github, 
  Youtube,
  ChevronRight,
  TrendingUp,
  Lightbulb,
  BarChart3,
  FileText
} from 'lucide-react';

export default function LaunchPulseFooter() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert('Thanks for subscribing!');
      setEmail('');
    }
  };

  const footerLinks = {
    products: [
      { name: 'Idea Evaluator', icon: Lightbulb, href: '#' },
      { name: 'Market Simulator', icon: BarChart3, href: '#' },
      { name: 'Trend Forecaster', icon: TrendingUp, href: '#' },
      { name: 'Protocol Library', icon: FileText, href: '#' }
    ],
    industries: [
      { name: 'Technology & IT', href: '#' },
      { name: 'Fashion & Clothing', href: '#' },
      { name: 'Construction', href: '#' },
      { name: 'E-commerce', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Success Stories', href: '#' },
      { name: 'Blog & Insights', href: '#' },
      { name: 'Careers', href: '#' }
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'Contact Support', href: '#' }
    ]
  };

  return (
    <footer className="bg-white border-t border-gray-200">
      {/* CTA Section */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Ready to Launch Your Idea?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Get AI-powered insights and validate your business idea with data-driven predictions
            </p>
            <button 
              className="group px-8 py-4 bg-gray-900 text-white rounded-full font-semibold transition-all duration-300 hover:bg-gray-800"
              style={{
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transform: 'perspective(1000px) rotateX(0deg)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
              }}
            >
              <span className="flex items-center">
                Start Free Evaluation
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">LaunchPulse</span>
            </div>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              AI-powered business idea evaluation and market simulation platform. Make data-driven decisions and predict your startup's success.
            </p>
            
            {/* Social Links with 3D Effect */}
            <div className="flex space-x-3">
              {[
                { icon: Twitter, href: '#', color: 'bg-gray-100 hover:bg-blue-600 hover:text-white' },
                { icon: Linkedin, href: '#', color: 'bg-gray-100 hover:bg-blue-700 hover:text-white' },
                { icon: Github, href: '#', color: 'bg-gray-100 hover:bg-gray-900 hover:text-white' },
                { icon: Youtube, href: '#', color: 'bg-gray-100 hover:bg-red-600 hover:text-white' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className={`group relative w-10 h-10 ${social.color} text-gray-700 rounded-lg flex items-center justify-center transition-all duration-300`}
                  style={{
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    transform: 'perspective(1000px) rotateX(0deg)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(-10deg) translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                  }}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-gray-900 flex items-center">
              <span className="w-1 h-5 bg-blue-600 mr-2 rounded"></span>
              Products
            </h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="group flex items-center text-gray-600 hover:text-gray-900 transition-all"
                  >
                    <link.icon className="w-4 h-4 mr-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                    <span className="text-sm group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Column */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-gray-900 flex items-center">
              <span className="w-1 h-5 bg-blue-600 mr-2 rounded"></span>
              Industries
            </h3>
            <ul className="space-y-3">
              {footerLinks.industries.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-all text-sm block hover:translate-x-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-gray-900 flex items-center">
              <span className="w-1 h-5 bg-blue-600 mr-2 rounded"></span>
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-all text-sm block hover:translate-x-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-gray-900 flex items-center">
              <span className="w-1 h-5 bg-blue-600 mr-2 rounded"></span>
              Support
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-all text-sm block hover:translate-x-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section with 3D Effect */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Stay Updated</h3>
            <p className="text-gray-600 text-sm mb-4">
              Get the latest insights and market trends delivered to your inbox
            </p>
            <div className="relative">
              <div 
                className="relative overflow-hidden rounded-full bg-gray-100 p-1 transition-all"
                style={{
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-6 py-3 bg-transparent text-gray-900 placeholder-gray-500 outline-none"
                />
                <button
                  onClick={handleSubscribe}
                  className="absolute right-1 top-1 bottom-1 px-6 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition-all"
                  style={{
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                  }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info Cards with 3D Effect */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: MapPin, title: 'Location', info: 'Lahore, Punjab, Pakistan', color: 'bg-blue-50 hover:bg-blue-100' },
            { icon: Mail, title: 'Email', info: 'hello@launchpulse.ai', color: 'bg-gray-50 hover:bg-gray-100' },
            { icon: Phone, title: 'Phone', info: '+92 300 1234567', color: 'bg-blue-50 hover:bg-blue-100' }
          ].map((contact, idx) => (
            <div
              key={idx}
              className={`relative p-4 ${contact.color} rounded-xl border border-gray-200 transition-all duration-300 cursor-pointer`}
              style={{
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                transform: 'perspective(1000px) rotateX(0deg)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
              }}
            >
              <div className="flex items-center space-x-3">
                <contact.icon className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-600">{contact.title}</p>
                  <p className="text-sm font-medium text-gray-900">{contact.info}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © 2025 LaunchPulse. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}