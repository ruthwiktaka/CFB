'use client';

import { useState, useEffect } from 'react';
import { Heart, Droplet, Users, Award } from 'lucide-react';

interface LoadingPageProps {
  onLoadingComplete?: () => void;
  duration?: number;
}

const LoadingPage: React.FC<LoadingPageProps> = ({ 
  onLoadingComplete, 
  duration = 3000 
}) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  
  const loadingSteps = [
    { icon: Heart, text: 'Connecting hearts...', color: 'text-red-600' },
    { icon: Droplet, text: 'Finding donors...', color: 'text-blue-600' },
    { icon: Users, text: 'Building community...', color: 'text-green-600' },
    { icon: Award, text: 'Saving lives...', color: 'text-yellow-600' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          if (onLoadingComplete) {
            setTimeout(onLoadingComplete, 500);
          }
          return 100;
        }
        return prevProgress + (100 / (duration / 100));
      });
    }, 100);

    return () => clearInterval(interval);
  }, [duration, onLoadingComplete]);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prevStep) => (prevStep + 1) % loadingSteps.length);
    }, duration / loadingSteps.length);

    return () => clearInterval(stepInterval);
  }, [duration, loadingSteps.length]);

  const CurrentIcon = loadingSteps[currentStep].icon;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-red-50 via-white to-blue-50 flex items-center justify-center z-50">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 animate-ping">
          <Heart className="h-8 w-8 text-red-200 fill-current opacity-60" />
        </div>
        <div className="absolute top-3/4 right-1/4 animate-ping" style={{ animationDelay: '1s' }}>
          <Droplet className="h-6 w-6 text-blue-200 fill-current opacity-60" />
        </div>
        <div className="absolute bottom-1/4 left-1/3 animate-ping" style={{ animationDelay: '2s' }}>
          <Users className="h-7 w-7 text-green-200 opacity-60" />
        </div>
        <div className="absolute top-1/3 right-1/3 animate-ping" style={{ animationDelay: '0.5s' }}>
          <Award className="h-5 w-5 text-yellow-200 opacity-60" />
        </div>
      </div>

      {/* Main Loading Content */}
      <div className="relative text-center max-w-md mx-auto px-8">
        {/* Logo Area */}
        <div className="mb-8">
          <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Heart className="h-12 w-12 text-red-600 fill-current animate-pulse" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Call for Blood</h1>
          <p className="text-gray-600">Connecting hearts, saving lives</p>
        </div>

        {/* Animated Step Indicator */}
        <div className="mb-8">
          <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-md">
            <CurrentIcon className={`h-10 w-10 ${loadingSteps[currentStep].color} animate-bounce`} />
          </div>
          <p className="text-lg font-semibold text-gray-700 animate-pulse">
            {loadingSteps[currentStep].text}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
            <div 
              className="bg-gradient-to-r from-red-500 to-red-600 h-full rounded-full transition-all duration-300 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white opacity-30 animate-pulse"></div>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">{Math.round(progress)}% complete</p>
        </div>

        {/* Stats Preview */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-white bg-opacity-70 rounded-lg p-3 shadow-sm">
            <div className="text-2xl font-bold text-red-600 animate-pulse">1,200+</div>
            <div className="text-xs text-gray-600">Lives Saved</div>
          </div>
          <div className="bg-white bg-opacity-70 rounded-lg p-3 shadow-sm">
            <div className="text-2xl font-bold text-blue-600 animate-pulse">800+</div>
            <div className="text-xs text-gray-600">Donors</div>
          </div>
          <div className="bg-white bg-opacity-70 rounded-lg p-3 shadow-sm">
            <div className="text-2xl font-bold text-green-600 animate-pulse">24/7</div>
            <div className="text-xs text-gray-600">Available</div>
          </div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2 mt-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-red-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Message */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-gray-500 text-sm animate-pulse">
          Preparing your lifesaving experience...
        </p>
      </div>
    </div>
  );
};

export default LoadingPage;