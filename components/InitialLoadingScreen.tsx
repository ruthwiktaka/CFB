'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface InitialLoadingScreenProps {
  onLoadingComplete: () => void;
}

const InitialLoadingScreen: React.FC<InitialLoadingScreenProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [bloodFlow, setBloodFlow] = useState(0);
  const [isClient, setIsClient] = useState(false);
  
  const loadingPhases = [
    'Connecting donors...',
    'Preparing blood transfusion...',
    'Establishing life connection...',
    'Transferring hope...',
    'Saving lives together!'
  ];

  // Ensure client-side only rendering for random elements
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return; // Don't start progress until client-side
    
    let progressInterval: NodeJS.Timeout;
    let completionTimeout: NodeJS.Timeout;
    
    const startProgress = () => {
      progressInterval = setInterval(() => {
        setProgress(prev => {
          // Calculate new progress with guaranteed 100% completion
          let newProgress;
          
          if (prev < 95) {
            // Normal increment until 95%
            newProgress = prev + 0.75;
          } else if (prev < 99) {
            // Slower increment from 95% to 99%
            newProgress = prev + 0.25;
          } else {
            // Final push to exactly 100%
            newProgress = 100;
          }
          
          // Ensure we never exceed 100%
          newProgress = Math.min(newProgress, 100);
          
          // Update phase and blood flow based on progress
          const phaseIndex = Math.min(Math.floor(newProgress / 20), loadingPhases.length - 1);
          setCurrentPhase(phaseIndex);
          
          // Sync blood flow with progress
          setBloodFlow(newProgress);
          
          // Handle completion
          if (newProgress >= 100) {
            console.log('🎉 Loading reached 100%! Initiating completion sequence...');
            clearInterval(progressInterval);
            
            // Ensure we show 100% state for a good amount of time
            completionTimeout = setTimeout(() => {
              console.log('🚀 Completing loading screen transition...');
              onLoadingComplete();
            }, 2500); // Extended time to appreciate 100% completion
            
            return 100; // Explicitly return 100
          }
          
          return newProgress;
        });
      }, 50); // Faster interval for smoother animation
    };

    // Start progress after a brief delay
    const initialDelay = setTimeout(() => {
      startProgress();
    }, 500);

    // Failsafe: Force completion after maximum time (15 seconds)
    const failsafeTimeout = setTimeout(() => {
      console.log('⚠️ Failsafe triggered - forcing 100% completion');
      setProgress(100);
      setBloodFlow(100);
      setCurrentPhase(loadingPhases.length - 1);
      clearInterval(progressInterval);
      
      setTimeout(() => {
        console.log('🔒 Failsafe completion transition');
        onLoadingComplete();
      }, 1000);
    }, 15000); // 15 second maximum

    return () => {
      clearInterval(progressInterval);
      clearTimeout(completionTimeout);
      clearTimeout(initialDelay);
      clearTimeout(failsafeTimeout);
    };
  }, [onLoadingComplete, loadingPhases.length, isClient]);

  // Show minimal loading state during SSR
  if (!isClient) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-red-950 via-red-900 to-black flex items-center justify-center z-[9999]">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Call for Blood
          </h1>
          <p className="text-red-200 text-xl">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-red-950 via-red-900 to-black flex items-center justify-center z-[9999] overflow-hidden">
      {/* Ultra-Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Dynamic rotating gradients */}
        <div className="absolute inset-0 bg-gradient-conic from-red-900/20 via-red-800/10 to-red-950/15 animate-spin-slow"></div>
        <div className="absolute inset-0 bg-gradient-conic from-transparent via-red-700/8 to-transparent animate-reverse-spin"></div>
        
        {/* Pulsing energy waves */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-red-500/15 via-red-600/8 to-transparent rounded-full blur-2xl animate-mega-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-radial from-red-400/12 via-red-500/6 to-transparent rounded-full blur-2xl animate-mega-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-red-600/8 via-red-700/4 to-transparent rounded-full blur-3xl animate-mega-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Flowing energy streams */}
        {isClient && Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`stream-${i}`}
            className="absolute w-px h-32 bg-gradient-to-b from-transparent via-red-400/30 to-transparent animate-float-stream"
            style={{
              left: `${(i + 1) * 12.5}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + Math.random() * 2}s`,
              transform: `rotate(${Math.random() * 360}deg)`
            }}
          />
        ))}
        
        {/* Animated blood cells */}
        {isClient && Array.from({ length: 25 }).map((_, i) => (
          <div
            key={`cell-${i}`}
            className="absolute rounded-full bg-red-400/20 animate-blood-cell"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 3}px`,
              height: `${Math.random() * 6 + 3}px`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          />
        ))}
        
        {/* Heartbeat pulse waves */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={`pulse-${i}`}
            className="absolute border border-red-400/10 rounded-full animate-heartbeat-wave"
            style={{
              left: '50%',
              top: '50%',
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              marginLeft: `${-(100 + i * 50)}px`,
              marginTop: `${-(100 + i * 50)}px`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: '3s'
            }}
          />
        ))}
        
        {/* Enhanced floating hearts with more variety */}
        {isClient && Array.from({ length: 12 }).map((_, i) => (
          <Heart
            key={`heart-${i}`}
            className="absolute text-red-300 animate-heart-float fill-current"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 8}px`,
              opacity: Math.random() * 0.15 + 0.05,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 8}s`,
              transform: `rotate(${Math.random() * 360}deg)`
            }}
          />
        ))}
        
        {/* Completion celebration effects */}
        {progress >= 100 && isClient && (
          <div className="absolute inset-0">
            {/* Success burst */}
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={`burst-${i}`}
                className="absolute w-2 h-2 bg-green-400 rounded-full animate-success-burst"
                style={{
                  left: '50%',
                  top: '50%',
                  animationDelay: `${i * 0.1}s`,
                  transform: `rotate(${i * 12}deg) translateY(-${100 + Math.random() * 100}px)`
                }}
              />
            ))}
            {/* Golden completion glow */}
            <div className="absolute inset-0 bg-gradient-radial from-yellow-400/20 via-green-400/10 to-transparent animate-completion-glow"></div>
          </div>
        )}
        
        {/* Enhanced grid pattern with animation */}
        <div className="absolute inset-0 opacity-[0.03] animate-grid-shift">
          <div className="w-full h-full" style={{
            backgroundImage: `
              radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0),
              radial-gradient(circle at 20px 20px, rgba(239,68,68,0.3) 1px, transparent 0)
            `,
            backgroundSize: '40px 40px, 60px 60px'
          }}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative text-center max-w-4xl mx-auto px-8">
        {/* Enhanced Brand Title */}
        <div className="mb-20">
          <div className="relative">
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-red-100 to-red-200 mb-6 tracking-tight leading-tight">
              Call for Blood
            </h1>
            {/* Subtle glow effect behind text */}
            <div className="absolute inset-0 text-5xl md:text-7xl font-bold text-red-400 opacity-20 blur-sm -z-10">
              Call for Blood
            </div>
          </div>
          <p className="text-red-200 text-xl md:text-2xl font-light tracking-wide opacity-90">
            Connecting Lives Through Compassion
          </p>
          <div className="mt-4 w-32 h-1 bg-gradient-to-r from-transparent via-red-400 to-transparent mx-auto opacity-60"></div>
        </div>

        {/* Your Actual Image with Blood Flow Animation */}
        <div className="relative mb-12 w-full max-w-6xl mx-auto h-96">
          {/* Your Original Image */}
          <div className="relative w-full h-full overflow-hidden rounded-3xl">
            <img 
              src="data:image/jpeg;base64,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"
              alt="Blood transfusion hands"
              className="w-full h-full object-cover"
            />
            
            {/* Animated Blood Flow Overlays */}
            <div className="absolute inset-0">
              {/* Blood flow animation overlay */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="bloodFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: '#dc2626', stopOpacity: 0.3 }} />
                    <stop offset={`${bloodFlow * 0.5}%`} style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
                    <stop offset={`${bloodFlow}%`} style={{ stopColor: '#f87171', stopOpacity: 0.8 }} />
                    <stop offset="100%" style={{ stopColor: '#fca5a5', stopOpacity: 0.2 }} />
                  </linearGradient>
                </defs>
                
                {/* Blood flow path from left hand to center (blood bag area) */}
                <path
                  d="M 15 50 Q 35 45 50 50"
                  fill="none"
                  stroke="url(#bloodFlow)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.9"
                >
                  <animate attributeName="stroke-width" values="1.5;3;1.5" dur="2s" repeatCount="indefinite" />
                </path>
                
                {/* Blood flow path from center to right hand */}
                <path
                  d="M 50 50 Q 70 45 85 50"
                  fill="none"
                  stroke="url(#bloodFlow)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity={bloodFlow > 30 ? 0.9 : 0.2}
                >
                  <animate attributeName="stroke-width" values="1.5;3;1.5" dur="2s" repeatCount="indefinite" />
                </path>
                
                {/* Animated blood particles */}
                {isClient && Array.from({ length: 6 }).map((_, i) => {
                  const particleProgress = ((bloodFlow + i * 16.66) % 100);
                  let x, y;
                  
                  if (particleProgress < 50) {
                    // First path: left hand to center
                    const t = particleProgress / 50;
                    x = 15 + t * 35;
                    y = 50 - 5 * Math.sin(t * Math.PI);
                  } else {
                    // Second path: center to right hand
                    const t = (particleProgress - 50) / 50;
                    x = 50 + t * 35;
                    y = 50 - 5 * Math.sin(t * Math.PI);
                  }
                  
                  return bloodFlow > i * 10 ? (
                    <circle
                      key={`blood-particle-${i}`}
                      cx={x}
                      cy={y}
                      r="1"
                      fill="#dc2626"
                      opacity="0.8"
                    >
                      <animate attributeName="opacity" values="0.8;0.4;0.8" dur="1s" repeatCount="indefinite" />
                      <animate attributeName="r" values="0.8;1.5;0.8" dur="1s" repeatCount="indefinite" />
                    </circle>
                  ) : null;
                })}
              </svg>
              
              {/* Glowing effect on hands */}
              <div 
                className="absolute left-[10%] top-[40%] w-20 h-20 rounded-full opacity-30"
                style={{
                  background: 'radial-gradient(circle, rgba(220, 38, 38, 0.6) 0%, transparent 70%)',
                  animation: 'pulse 2s infinite'
                }}
              />
              
              <div 
                className="absolute right-[10%] top-[40%] w-20 h-20 rounded-full opacity-30"
                style={{
                  background: `radial-gradient(circle, rgba(34, 197, 94, ${bloodFlow > 50 ? 0.6 : 0.2}) 0%, transparent 70%)`,
                  animation: bloodFlow > 50 ? 'pulse 2s infinite' : 'none'
                }}
              />
              
              {/* Blood bag glow effect in center */}
              <div 
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-24 opacity-40"
                style={{
                  background: `radial-gradient(ellipse, rgba(220, 38, 38, ${bloodFlow / 100 * 0.8}) 0%, transparent 70%)`,
                  animation: bloodFlow > 20 ? 'pulse 3s infinite' : 'none'
                }}
              />
            </div>
          </div>
        </div>

        {/* Enhanced Loading Text */}
        <div className="mb-10">
          <div className={`backdrop-blur-sm rounded-2xl p-8 border shadow-2xl transition-all duration-1000 ${
            progress >= 100 
              ? 'bg-gradient-to-br from-green-900/30 to-yellow-900/20 border-green-500/30' 
              : 'bg-black/20 border-red-500/20'
          }`}>
            <p className={`text-2xl font-medium mb-6 tracking-wide transition-all duration-500 ${
              progress >= 100 ? 'text-green-100' : 'text-white'
            }`}>
              {progress >= 100 ? '🎉 Life Connection Established! 🎉' : loadingPhases[currentPhase]}
            </p>
            <div className={`text-xl font-bold mb-6 transition-all duration-500 ${
              progress >= 100 ? 'text-green-200' : 'text-red-200'
            }`}>
              {Math.round(progress)}% Complete
              {progress >= 100 && (
                <div className="mt-2 text-yellow-300 text-lg animate-pulse">
                  ✨ Mission Accomplished! ✨
                </div>
              )}
            </div>
            
            {/* Enhanced Progress Bar */}
            <div className="relative max-w-lg mx-auto mb-6">
              <div className={`backdrop-blur-sm rounded-full h-4 overflow-hidden border transition-all duration-1000 ${
                progress >= 100 ? 'bg-green-900/30 border-green-500/30' : 'bg-red-900/30 border-red-500/30'
              }`}>
                <div 
                  className={`h-full rounded-full transition-all duration-500 ease-out relative ${
                    progress >= 100 
                      ? 'bg-gradient-to-r from-green-400 via-yellow-400 to-green-400' 
                      : 'bg-gradient-to-r from-red-500 via-red-400 to-red-300'
                  }`}
                  style={{ width: `${progress}%` }}
                >
                  {/* Animated shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
                  {/* Success sparkle effect */}
                  {progress >= 100 && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-300/50 to-transparent animate-pulse"></div>
                  )}
                </div>
              </div>
              {/* Progress glow */}
              <div 
                className={`absolute top-0 left-0 h-full rounded-full blur-sm transition-all duration-500 ${
                  progress >= 100 
                    ? 'bg-gradient-to-r from-green-500/70 to-yellow-400/70' 
                    : 'bg-gradient-to-r from-red-500/50 to-red-300/50'
                }`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            {/* Phase indicators */}
            <div className="flex justify-center space-x-3">
              {loadingPhases.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index <= currentPhase 
                      ? 'bg-red-400 shadow-lg shadow-red-400/50' 
                      : 'bg-red-800/50'
                  }`}
                >
                  {index <= currentPhase && (
                    <div className="w-full h-full rounded-full bg-red-300 animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Inspiring Message */}
        <div className="text-center space-y-4">
          <div className="relative">
            <p className="text-red-100 text-xl font-light italic mb-3 leading-relaxed">
              "Every donation creates a lifeline"
            </p>
            <div className="flex justify-center">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-red-400 to-transparent"></div>
            </div>
          </div>
          <p className="text-red-300 text-base opacity-80 tracking-wide">
            Connecting hearts, one drop at a time...
          </p>
        </div>
      </div>
    </div>
  );
};

export default InitialLoadingScreen;