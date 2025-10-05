"use client";
import React, { useState } from 'react';
import { 
  Lightbulb,
  BarChart3,
  TrendingUp,
  Target,
  Zap,
  Brain,
  Database,
  LineChart,
  PieChart,
  Activity,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function LaunchPulseFeatures() {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);

  const tabs = [
    {
      id: 0,
      title: 'Idea Evaluation',
      icon: Lightbulb,
      description: 'AI-powered analysis of your business concept',
      color: 'from-blue-600 to-blue-700',
      features: [
        'Market viability assessment',
        'Competition analysis',
        'Target audience identification',
        'Revenue potential estimation'
      ],
      stats: { accuracy: '92%', speed: '2 min', insights: '50+' }
    },
    {
      id: 1,
      title: 'Market Simulator',
      icon: BarChart3,
      description: 'Real-time market scenario simulations',
      color: 'from-purple-600 to-purple-700',
      features: [
        'Multiple scenario testing',
        'Risk factor analysis',
        'Financial projections',
        'Market condition modeling'
      ],
      stats: { scenarios: '100+', accuracy: '88%', depth: 'Advanced' }
    },
    {
      id: 2,
      title: 'Trend Forecasting',
      icon: TrendingUp,
      description: 'Predict future market trends and opportunities',
      color: 'from-green-600 to-green-700',
      features: [
        '3-5 year market predictions',
        'Industry trend analysis',
        'Technology adoption curves',
        'Consumer behavior patterns'
      ],
      stats: { timeframe: '5 years', data: '10M+', accuracy: '85%' }
    }
  ];

  const mainFeatures = [
    {
      icon: Brain,
      title: 'AI-Powered Intelligence',
      description: 'Advanced machine learning models trained on thousands of successful and failed startups',
      color: 'bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white'
    },
    {
      icon: Database,
      title: 'Real-Time Data',
      description: 'Access to live market data, industry trends, and competitive intelligence from multiple sources',
      color: 'bg-purple-100 text-purple-600 hover:bg-purple-600 hover:text-white'
    },
    {
      icon: Target,
      title: 'Precision Targeting',
      description: 'Identify your ideal customer segments with demographic and psychographic analysis',
      color: 'bg-green-100 text-green-600 hover:bg-green-600 hover:text-white'
    },
    {
      icon: Activity,
      title: 'Success Metrics',
      description: 'Track key performance indicators and success probability with interactive dashboards',
      color: 'bg-orange-100 text-orange-600 hover:bg-orange-600 hover:text-white'
    }
  ];

  return (
    <div className="relative bg-white py-20 overflow-hidden">
      {/* Background Elements - Same as Hero */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #e5e7eb 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </div>

      {/* Floating Elements - Same as Hero */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <style>{`
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div 
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white rounded-full shadow-lg border border-gray-200 mb-6"
            style={{
              boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
              transform: 'perspective(1000px) rotateX(0deg)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'perspective(1000px) rotateX(-8deg) translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
            }}
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-gray-900">Powerful Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Validate Your Idea
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to launch, our AI-powered platform guides you through every step with data-driven insights
          </p>
        </div>

        {/* Interactive Tabs Section */}
        <div className="mb-20">
          {/* Tab Navigation */}
          <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group relative px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-900 border-2 border-gray-200 hover:border-gray-900'
                }`}
                style={{
                  boxShadow: activeTab === tab.id ? '0 8px 20px rgba(0,0,0,0.15)' : '0 2px 8px rgba(0,0,0,0.05)',
                  transform: 'perspective(1000px) rotateX(0deg)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(-8deg) translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                  e.currentTarget.style.boxShadow = activeTab === tab.id ? '0 8px 20px rgba(0,0,0,0.15)' : '0 2px 8px rgba(0,0,0,0.05)';
                }}
              >
                <div className="flex items-center space-x-3">
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.title}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Features List */}
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  {tabs[activeTab].title}
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  {tabs[activeTab].description}
                </p>
              </div>

              <div className="space-y-4">
                {tabs[activeTab].features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300"
                    style={{
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                      transform: 'perspective(1000px) rotateX(0deg)',
                      animationDelay: `${idx * 0.1}s`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'perspective(1000px) rotateX(-5deg) translateY(-2px) translateX(8px)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0) translateX(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                    }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                className="group mt-8 px-8 py-4 bg-gray-900 text-white rounded-full font-semibold inline-flex items-center space-x-2 transition-all duration-300"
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
                <span>Try This Feature</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>

            {/* Right: Stats Display */}
            <div className="relative h-96">
              <div 
                className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-200 p-8 flex flex-col justify-center"
                style={{
                  boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
                  transform: 'perspective(1000px) rotateY(0deg)',
                  transition: 'all 0.5s ease'
                }}
              >
                <div className="space-y-8">
                  {Object.entries(tabs[activeTab].stats).map(([key, value], idx) => (
                    <div 
                      key={key}
                      className="space-y-2"
                      style={{
                        animation: `fadeInRight 0.5s ease-out ${idx * 0.1}s both`
                      }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 font-medium capitalize">{key}</span>
                        <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                          {value}
                        </span>
                      </div>
                      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${tabs[activeTab].color} rounded-full transition-all duration-1000`}
                          style={{ width: '90%' }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mainFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="group relative bg-white rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:shadow-2xl"
              style={{
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                transform: 'perspective(1000px) rotateX(0deg)'
              }}
              onMouseEnter={(e) => {
                setHoveredCard(idx);
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(-10deg) translateY(-12px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                setHoveredCard(null);
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
              }}
            >
              <div className={`inline-flex p-4 rounded-xl mb-4 transition-all duration-300 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}