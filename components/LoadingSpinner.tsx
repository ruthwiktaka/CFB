'use client';

import { Heart, Droplet } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  text?: string;
  fullScreen?: boolean;
  variant?: 'heart' | 'droplet' | 'pulse' | 'dots';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  text,
  fullScreen = false,
  variant = 'heart'
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const HeartSpinner = () => (
    <div className="relative">
      <Heart className={`${sizeClasses[size]} text-red-600 fill-current animate-pulse`} />
      <div className="absolute inset-0 animate-ping">
        <Heart className={`${sizeClasses[size]} text-red-300 fill-current opacity-75`} />
      </div>
    </div>
  );

  const DropletSpinner = () => (
    <div className="relative">
      <Droplet className={`${sizeClasses[size]} text-red-600 fill-current animate-bounce`} />
      <div className="absolute inset-0 animate-pulse">
        <Droplet className={`${sizeClasses[size]} text-red-300 fill-current opacity-50`} />
      </div>
    </div>
  );

  const PulseSpinner = () => (
    <div className="flex space-x-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`${size === 'sm' ? 'w-2 h-2' : size === 'md' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-5 h-5'} bg-red-600 rounded-full animate-pulse`}
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  );

  const DotsSpinner = () => (
    <div className="flex space-x-1">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={`${size === 'sm' ? 'w-1.5 h-1.5' : size === 'md' ? 'w-2 h-2' : size === 'lg' ? 'w-3 h-3' : 'w-4 h-4'} bg-red-600 rounded-full animate-bounce`}
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </div>
  );

  const renderSpinner = () => {
    switch (variant) {
      case 'heart':
        return <HeartSpinner />;
      case 'droplet':
        return <DropletSpinner />;
      case 'pulse':
        return <PulseSpinner />;
      case 'dots':
        return <DotsSpinner />;
      default:
        return <HeartSpinner />;
    }
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-90 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="text-center">
          <div className="mb-4 flex justify-center">
            {renderSpinner()}
          </div>
          {text && (
            <p className="text-gray-600 text-lg font-medium animate-pulse">
              {text}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center space-x-2">
      {renderSpinner()}
      {text && (
        <span className="text-gray-600 font-medium animate-pulse">
          {text}
        </span>
      )}
    </div>
  );
};

export default LoadingSpinner;