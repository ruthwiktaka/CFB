'use client';

import { useState, useEffect } from 'react';
import { X, Award, Calendar, Users, Gift, Sparkles } from 'lucide-react';

interface BannerData {
  id: string;
  type: 'milestone' | 'achievement' | 'event' | 'announcement';
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  gradient: string;
  buttonText: string;
  buttonLink: string;
  showDate?: string;
  priority: number; // Higher number = higher priority
}

const bannerData: BannerData[] = [
  {
    id: 'milestone-1000-lives',
    type: 'milestone',
    title: '🎉 1,000 Lives Saved!',
    subtitle: 'Historic Milestone Achieved',
    description: 'Thanks to our amazing community of donors, we have successfully facilitated blood donations that have saved over 1,000 lives!',
    icon: Award,
    gradient: 'from-yellow-400 to-orange-500',
    buttonText: 'Celebrate With Us',
    buttonLink: '/about',
    priority: 10
  },
  {
    id: 'event-blood-drive',
    type: 'event',
    title: '🩸 Emergency Blood Drive',
    subtitle: 'This Weekend - Community Center',
    description: 'Join us for a special emergency blood drive this Saturday and Sunday. All blood types needed urgently!',
    icon: Calendar,
    gradient: 'from-red-500 to-red-600',
    buttonText: 'Register Now',
    buttonLink: '/donate',
    showDate: '2024-12-15',
    priority: 8
  },
  {
    id: 'achievement-500-donors',
    type: 'achievement',
    title: '🏆 500+ Active Donors',
    subtitle: 'Growing Community',
    description: 'Our donor community has grown to over 500 active members! Thank you for being part of this life-saving network.',
    icon: Users,
    gradient: 'from-blue-500 to-purple-600',
    buttonText: 'View Community',
    buttonLink: '/gallery',
    priority: 6
  },
  {
    id: 'special-holiday',
    type: 'announcement',
    title: '🎁 Holiday Blood Drive',
    subtitle: 'Give the Gift of Life',
    description: 'This holiday season, give the most precious gift of all. Special holiday blood donation events with refreshments!',
    icon: Gift,
    gradient: 'from-green-500 to-red-500',
    buttonText: 'Learn More',
    buttonLink: '/gallery',
    priority: 7
  }
];

const BannerModal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentBanner, setCurrentBanner] = useState<BannerData | null>(null);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if we should show a banner
    const checkBannerDisplay = () => {
      // Don't show if already shown in this session
      if (hasShown) return;

      // Get the highest priority banner
      const activeBanner = bannerData
        .sort((a, b) => b.priority - a.priority)
        .find(banner => {
          // For event banners, check if they're still relevant
          if (banner.type === 'event' && banner.showDate) {
            const eventDate = new Date(banner.showDate);
            const now = new Date();
            const daysDiff = Math.ceil((eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
            return daysDiff >= -1 && daysDiff <= 7; // Show 1 day after to 7 days before
          }
          return true;
        });

      if (activeBanner) {
        setCurrentBanner(activeBanner);
        // Show banner after a short delay
        setTimeout(() => {
          setIsVisible(true);
          setHasShown(true);
        }, 2000);
      }
    };

    checkBannerDisplay();
  }, [hasShown]);

  const closeBanner = () => {
    setIsVisible(false);
    // Optional: Set a cookie or localStorage to remember dismissal
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeBanner();
    }
  };

  if (!isVisible || !currentBanner) return null;

  const IconComponent = currentBanner.icon;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="relative max-w-lg w-full transform transition-all duration-500 ease-out animate-bounce-in">
        {/* Close Button */}
        <button
          onClick={closeBanner}
          className="absolute -top-2 -right-2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow z-10"
        >
          <X className="h-5 w-5 text-gray-600" />
        </button>

        {/* Modal Content */}
        <div className={`bg-gradient-to-br ${currentBanner.gradient} rounded-2xl shadow-2xl overflow-hidden`}>
          {/* Sparkle Animation */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-4 left-4 animate-pulse">
              <Sparkles className="h-6 w-6 text-white opacity-60" />
            </div>
            <div className="absolute top-8 right-8 animate-pulse" style={{ animationDelay: '1s' }}>
              <Sparkles className="h-4 w-4 text-white opacity-40" />
            </div>
            <div className="absolute bottom-6 left-6 animate-pulse" style={{ animationDelay: '2s' }}>
              <Sparkles className="h-5 w-5 text-white opacity-50" />
            </div>
          </div>

          <div className="relative p-8 text-white text-center">
            {/* Icon */}
            <div className="bg-white bg-opacity-20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
              <IconComponent className="h-10 w-10 text-white" />
            </div>

            {/* Content */}
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              {currentBanner.title}
            </h2>
            <h3 className="text-lg md:text-xl font-semibold mb-4 text-white text-opacity-90">
              {currentBanner.subtitle}
            </h3>
            <p className="text-white text-opacity-90 mb-8 leading-relaxed">
              {currentBanner.description}
            </p>


          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes bounce-in {
          0% {
            transform: scale(0.3) translateY(-100px);
            opacity: 0;
          }
          50% {
            transform: scale(1.05) translateY(0);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default BannerModal;