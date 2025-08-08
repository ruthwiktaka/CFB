'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Users, Calendar, Activity, Award, Globe, Clock } from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white overflow-hidden min-h-screen">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Hearts */}
        <div className="absolute top-20 left-10 animate-float">
          <Heart className="h-8 w-8 text-red-300 opacity-30 fill-current" />
        </div>
        <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '2s' }}>
          <Heart className="h-6 w-6 text-red-300 opacity-40 fill-current" />
        </div>
        <div className="absolute bottom-32 left-1/4 animate-float" style={{ animationDelay: '4s' }}>
          <Heart className="h-10 w-10 text-red-300 opacity-20 fill-current" />
        </div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-60 right-10 w-20 h-20 border border-white opacity-10 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-40 right-1/3 w-16 h-16 border border-white opacity-15 rotate-45 animate-pulse"></div>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/30 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-yellow-300 font-semibold">
                <Award className="h-5 w-5" />
                <span className="text-sm uppercase tracking-wide">Award-Winning Platform</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block">Be the</span>
                <span className="block text-yellow-300 bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
                  Lifeline.
                </span>
                <span className="block">
                  <span className="text-red-200">Donate Blood.</span>
                </span>
                <span className="block text-2xl md:text-4xl lg:text-5xl text-red-200 font-semibold">
                  Save Lives.
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-red-100 max-w-2xl leading-relaxed">
                Every drop counts. Join our community of 
                <span className="text-yellow-300 font-semibold"> 800+ heroes </span>
                and make a difference in someone's life today.
              </p>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/donate"
                className="group bg-yellow-400 hover:bg-yellow-500 text-red-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-2xl hover:shadow-yellow-400/25"
              >
                <Heart className="h-6 w-6 group-hover:animate-pulse" />
                <span>Donate Now</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/auth/patient-signup"
                className="group border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 backdrop-blur-sm"
              >
                <Users className="h-5 w-5" />
                <span>Need Blood?</span>
              </Link>
            </div>



            {/* Quick Access Links */}
            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                href="/auth/donor-login"
                className="bg-red-500 bg-opacity-50 hover:bg-opacity-70 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 backdrop-blur-sm"
              >
                Donor Login
              </Link>
              <Link
                href="/auth/patient-login"
                className="bg-blue-500 bg-opacity-50 hover:bg-opacity-70 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 backdrop-blur-sm"
              >
                Patient Login
              </Link>
              <Link
                href="/faqs"
                className="bg-gray-500 bg-opacity-30 hover:bg-opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 backdrop-blur-sm"
              >
                Quick FAQs
              </Link>
            </div>
          </div>

          {/* Right Content - Image/Visual */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Animated Heart */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-pulse-slow">
                  <Heart className="h-32 w-32 md:h-40 md:w-40 text-yellow-300 fill-current" />
                </div>
              </div>
              
              {/* Floating Icons */}
              <div className="absolute top-4 left-4 animate-bounce">
                <Users className="h-8 w-8 text-yellow-300" />
              </div>
              <div className="absolute top-4 right-4 animate-bounce" style={{ animationDelay: '1s' }}>
                <Calendar className="h-8 w-8 text-yellow-300" />
              </div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce" style={{ animationDelay: '2s' }}>
                <Heart className="h-6 w-6 text-yellow-300 fill-current" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;