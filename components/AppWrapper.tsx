'use client';

import { useState } from 'react';
import InitialLoadingScreen from './InitialLoadingScreen';

interface AppWrapperProps {
  children: React.ReactNode;
}

const AppWrapper: React.FC<AppWrapperProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoadingComplete = () => {
    console.log('🎉 AppWrapper: Loading completed at 100% - Starting transition...');
    setIsLoading(false);
    
    // Smooth transition to main content
    setTimeout(() => {
      setShowContent(true);
      console.log('✅ AppWrapper: Main content displayed');
    }, 500); // Smooth transition delay
  };

  if (isLoading) {
    return <InitialLoadingScreen onLoadingComplete={handleLoadingComplete} />;
  }

  return (
    <div className={`transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
      {children}
    </div>
  );
};

export default AppWrapper;