'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Users } from 'lucide-react';

const GalleryPreview = () => {
  const previewImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
      alt: 'Blood donation camp',
      title: 'Community Blood Drive 2024',
      date: 'March 15, 2024'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      alt: 'University campus drive',
      title: 'University Campus Drive',
      date: 'February 20, 2024'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop',
      alt: 'Corporate partnership event',
      title: 'Corporate Partnership Event',
      date: 'January 10, 2024'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800  mb-4">
            Our Impact in Pictures
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600  max-w-2xl mx-auto">
            Take a look at our recent blood donation events and see the community coming together to save lives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {previewImages.map((image, index) => (
            <div 
              key={image.id} 
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Overlay Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-semibold mb-1">{image.title}</h3>
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="h-4 w-4" />
                    <span>{image.date}</span>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-4 bg-white">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{image.title}</h3>
                <div className="flex items-center space-x-2 text-gray-600 text-sm">
                  <Calendar className="h-4 w-4" />
                  <span>{image.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Gallery Button */}
        <div className="text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            <Users className="h-6 w-6" />
            <span>View Gallery</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>


      </div>
    </section>
  );
};

export default GalleryPreview;