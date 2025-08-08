'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';

const FloatingCTA = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Link
        href="/donate"
        className="group bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center space-x-2 animate-pulse-slow"
        title="Donate Blood / Find Donor"
      >
        <Heart className="h-6 w-6 fill-current" />
        <span className="hidden md:inline-block font-semibold">
          Donate / Find Donor
        </span>
      </Link>
    </div>
  );
};

export default FloatingCTA;