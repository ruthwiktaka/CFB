'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Calendar, Users, MapPin } from 'lucide-react';
import { mockEvents } from '@/lib/mockData';
import AlbumModal from '@/components/AlbumModal';

const GalleryPage = () => {
  const [selectedEvent, setSelectedEvent] = useState<typeof mockEvents[0] | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (event: typeof mockEvents[0], imageIndex: number) => {
    setSelectedEvent(event);
    setSelectedImageIndex(imageIndex);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
    setSelectedImageIndex(0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Event Gallery
            </h1>
            <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto">
              Witness the impact of our blood donation drives and the community coming together to save lives.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Blood Donation Events
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each event represents countless acts of kindness and the power of community collaboration.
            </p>
          </div>

          <div className="space-y-16">
            {mockEvents.map((event, eventIndex) => (
              <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Event Header */}
                <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                      <p className="text-red-100 mb-4 md:mb-0">{event.description}</p>
                    </div>
                    <div className="flex items-center space-x-4 text-red-100">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-5 w-5" />
                        <span>{new Date(event.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-5 w-5" />
                        <span>{event.images.length} Photos</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Event Images */}
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {event.images.map((image, imageIndex) => (
                      <div
                        key={imageIndex}
                        className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        onClick={() => openModal(event, imageIndex)}
                      >
                        <div className="relative h-64 bg-gray-200">
                          <Image
                            src={image}
                            alt={`${event.title} - Image ${imageIndex + 1}`}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                            <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="text-sm font-semibold">Click to view</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Event Stats */}
                <div className="bg-gray-50 px-6 py-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-red-600">{Math.floor(Math.random() * 50) + 20}</div>
                      <div className="text-gray-600 text-sm">Donors</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-600">{Math.floor(Math.random() * 30) + 15}</div>
                      <div className="text-gray-600 text-sm">Units Collected</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-600">{Math.floor(Math.random() * 25) + 10}</div>
                      <div className="text-gray-600 text-sm">Lives Saved</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Want to be part of our next event?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join our community of heroes and help us save more lives. Follow us on social media to stay updated about upcoming events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/donate"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300"
              >
                Register as Donor
              </a>
              <a
                href="/about"
                className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300"
              >
                Learn More About Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedEvent && (
        <AlbumModal
          isOpen={isModalOpen}
          onClose={closeModal}
          images={selectedEvent.images}
          initialIndex={selectedImageIndex}
          eventTitle={selectedEvent.title}
        />
      )}
    </div>
  );
};

export default GalleryPage;