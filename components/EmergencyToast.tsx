'use client';

import { useState, useEffect } from 'react';
import { X, AlertTriangle, Droplet, MapPin, Clock, Phone } from 'lucide-react';

interface EmergencyRequest {
  id: string;
  patientName: string;
  bloodGroup: string;
  location: string;
  urgency: 'critical' | 'urgent' | 'moderate';
  timePosted: string;
  contactNumber: string;
  hospital: string;
  unitsNeeded: number;
}

const mockEmergencyRequests: EmergencyRequest[] = [
  {
    id: 'emergency-1',
    patientName: 'John D.',
    bloodGroup: 'O-',
    location: 'City Hospital, Downtown',
    urgency: 'critical',
    timePosted: '5 minutes ago',
    contactNumber: '+1-555-0123',
    hospital: 'City General Hospital',
    unitsNeeded: 2
  },
  {
    id: 'emergency-2', 
    patientName: 'Sarah M.',
    bloodGroup: 'AB+',
    location: 'Memorial Hospital, Uptown',
    urgency: 'urgent',
    timePosted: '12 minutes ago',
    contactNumber: '+1-555-0456',
    hospital: 'Memorial Medical Center',
    unitsNeeded: 3
  },
  {
    id: 'emergency-3',
    patientName: 'Mike R.',
    bloodGroup: 'A+',
    location: 'Regional Medical, Eastside',
    urgency: 'urgent',
    timePosted: '8 minutes ago',
    contactNumber: '+1-555-0789',
    hospital: 'Regional Medical Center',
    unitsNeeded: 1
  },
  {
    id: 'emergency-4',
    patientName: 'Lisa K.',
    bloodGroup: 'B-',
    location: 'Children\'s Hospital, Central',
    urgency: 'critical',
    timePosted: '3 minutes ago',
    contactNumber: '+1-555-0321',
    hospital: 'Children\'s Medical Center',
    unitsNeeded: 2
  }
];

const EmergencyToast = () => {
  const [currentToast, setCurrentToast] = useState<EmergencyRequest | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [dismissedToasts, setDismissedToasts] = useState<Set<string>>(new Set());
  const [requestIndex, setRequestIndex] = useState(0);

  useEffect(() => {
    const showNextEmergency = () => {
      // Filter out dismissed toasts
      const availableRequests = mockEmergencyRequests.filter(
        request => !dismissedToasts.has(request.id)
      );

      if (availableRequests.length === 0) {
        // Don't reset - if user dismissed all, stop showing
        return;
      }

      const nextRequest = availableRequests[requestIndex % availableRequests.length];
      
      if (nextRequest) {
        setCurrentToast(nextRequest);
        setIsVisible(true);
        
        // Don't auto-hide - only manual dismissal
      }
    };

    // Initial delay, then show every 15 seconds
    const initialTimer = setTimeout(showNextEmergency, 3000);
    const interval = setInterval(showNextEmergency, 15000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [requestIndex, dismissedToasts]);

  const dismissToast = () => {
    console.log('Dismissing toast:', currentToast?.id);
    if (currentToast) {
      setDismissedToasts(prev => new Set(prev).add(currentToast.id));
      setRequestIndex(prev => prev + 1);
    }
    setIsVisible(false);
    setTimeout(() => {
      setCurrentToast(null);
    }, 300);
  };

  const handleContactClick = () => {
    if (currentToast) {
      // In a real app, this would open a contact modal or dial
      alert(`Contacting ${currentToast.hospital} at ${currentToast.contactNumber} for ${currentToast.patientName}`);
    }
  };

  if (!currentToast) return null;

  const urgencyColors = {
    critical: 'from-red-600 to-red-700 border-red-500',
    urgent: 'from-orange-500 to-orange-600 border-orange-400',
    moderate: 'from-yellow-500 to-yellow-600 border-yellow-400'
  };

  const urgencyIcons = {
    critical: '🚨',
    urgent: '⚠️',
    moderate: '📢'
  };

  return (
    <div 
      className={`fixed bottom-4 right-4 w-80 md:w-96 z-50 transition-all duration-500 ease-in-out ${
        isVisible ? 'transform translate-y-0 opacity-100' : 'transform translate-y-full opacity-0'
      }`}
      style={{ position: 'fixed' }}
    >
      <div className={`bg-gradient-to-r ${urgencyColors[currentToast.urgency]} rounded-lg shadow-2xl border-l-4 p-4 text-white relative overflow-hidden`}>
        {/* Animated Background Pulse */}
        <div className="absolute inset-0 bg-white opacity-10 animate-pulse"></div>
        
        {/* Close Button */}
        <button
          type="button"
          onClick={dismissToast}
          className="absolute top-2 right-2 z-20 text-white hover:text-gray-200 transition-all duration-200 bg-black bg-opacity-40 hover:bg-opacity-70 rounded-full p-1 w-8 h-8 flex items-center justify-center cursor-pointer hover:scale-110"
          aria-label="Close emergency alert"
          style={{ pointerEvents: 'auto' }}
        >
          <X className="h-4 w-4 pointer-events-none" />
        </button>

        {/* Content */}
        <div className="relative">
          {/* Header */}
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-lg">{urgencyIcons[currentToast.urgency]}</span>
            <div className="flex items-center space-x-1">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-bold text-sm uppercase tracking-wide">
                {currentToast.urgency} Blood Request
              </span>
            </div>
          </div>

          {/* Patient Info */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Patient: {currentToast.patientName}</span>
              <div className="flex items-center space-x-1 bg-white bg-opacity-20 px-2 py-1 rounded-full">
                <Droplet className="h-4 w-4" />
                <span className="font-bold">{currentToast.bloodGroup}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-1 text-sm text-white text-opacity-90">
              <MapPin className="h-4 w-4" />
              <span>{currentToast.location}</span>
            </div>
            
            <div className="flex items-center justify-between text-sm text-white text-opacity-90">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{currentToast.timePosted}</span>
              </div>
              <span>{currentToast.unitsNeeded} units needed</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <button
              onClick={handleContactClick}
              className="flex-1 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-1 text-sm"
            >
              <Phone className="h-4 w-4" />
              <span>Contact Hospital</span>
            </button>
            <button
              onClick={() => window.open('/donate', '_blank')}
              className="flex-1 bg-white text-gray-800 hover:bg-gray-100 px-4 py-2 rounded-lg font-semibold transition-colors duration-300 text-sm"
            >
              Donate Now
            </button>
          </div>

          {/* Bottom Disclaimer */}
          <div className="mt-3 text-xs text-white text-opacity-75 border-t border-white border-opacity-20 pt-2">
            <span>Emergency requests are verified by hospital staff</span>
          </div>
        </div>

        {/* Animated Border */}
        <div className="absolute bottom-0 left-0 h-1 bg-white opacity-30 animate-pulse w-full"></div>
        
        {/* Urgency Indicator */}
        {currentToast.urgency === 'critical' && (
          <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-red-400">
            <div className="absolute -top-4 -left-3 text-white text-xs font-bold animate-bounce">
              !!!
            </div>
          </div>
        )}
      </div>

      {/* Toast Animation Styles */}
      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes slide-down {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(100%);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default EmergencyToast;