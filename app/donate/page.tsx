'use client';

import { useState } from 'react';
import { Heart, Search, Users, Clock, Shield, Award } from 'lucide-react';
import DonorForm from '@/components/DonorForm';
import ReceiverForm from '@/components/ReceiverForm';

const DonatePage = () => {
  const [activeTab, setActiveTab] = useState<'donor' | 'receiver'>('donor');

  const benefits = [
    {
      icon: Heart,
      title: 'Save Lives',
      description: 'One donation can save up to 3 lives'
    },
    {
      icon: Shield,
      title: 'Health Benefits',
      description: 'Regular donation can improve your health'
    },
    {
      icon: Users,
      title: 'Community Impact',
      description: 'Help build a stronger, healthier community'
    },
    {
      icon: Award,
      title: 'Recognition',
      description: 'Get recognized as a lifesaving hero'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Donate Blood, Save Lives
            </h1>
            <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto mb-8">
              Join our community of heroes. Whether you want to donate blood or find a donor, we're here to help.
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-yellow-300">800+</div>
                <div className="text-red-100">Active Donors</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-yellow-300">1,200+</div>
                <div className="text-red-100">Lives Saved</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-yellow-300">24/7</div>
                <div className="text-red-100">Available</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-yellow-300">100%</div>
                <div className="text-red-100">Safe Process</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('donor')}
                className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  activeTab === 'donor'
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Heart className="h-5 w-5" />
                <span>Register as Donor</span>
              </button>
              <button
                onClick={() => setActiveTab('receiver')}
                className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  activeTab === 'receiver'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Search className="h-5 w-5" />
                <span>Find a Donor</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'donor' ? <DonorForm /> : <ReceiverForm />}
        </div>
      </section>

      {/* Benefits Section - Only show for donor tab */}
      {activeTab === 'donor' && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Why Donate Blood?
              </h2>
              <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Blood donation is one of the most valuable gifts you can give. Here's why it matters.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={benefit.title} className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-8 w-8 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {activeTab === 'donor' ? 'Donation Process' : 'How to Find a Donor'}
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {activeTab === 'donor' 
                ? 'Our simple 4-step process makes blood donation safe and convenient.'
                : 'Finding a compatible blood donor is easy with our platform.'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {activeTab === 'donor' ? (
              <>
                <div className="text-center">
                  <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Register</h3>
                  <p className="text-gray-600">Fill out the registration form with your details</p>
                </div>
                <div className="text-center">
                  <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Health Check</h3>
                  <p className="text-gray-600">Quick health screening and eligibility check</p>
                </div>
                <div className="text-center">
                  <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Donate</h3>
                  <p className="text-gray-600">Safe and comfortable donation process</p>
                </div>
                <div className="text-center">
                  <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">4</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Recovery</h3>
                  <p className="text-gray-600">Rest and refreshments before you leave</p>
                </div>
              </>
            ) : (
              <>
                <div className="text-center">
                  <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Submit Request</h3>
                  <p className="text-gray-600">Fill out the form with blood type needed</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Search Results</h3>
                  <p className="text-gray-600">View available donors in your area</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Contact Donor</h3>
                  <p className="text-gray-600">Reach out to compatible donors directly</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">4</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Coordinate</h3>
                  <p className="text-gray-600">Arrange donation time and location</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-12 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Clock className="h-6 w-6" />
            <h2 className="text-2xl font-bold">Emergency Blood Need?</h2>
          </div>
          <p className="text-red-100 mb-6 max-w-2xl mx-auto">
            For urgent blood requirements, contact our 24/7 emergency helpline or visit the nearest hospital emergency room.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+1-555-BLOOD-911"
              className="bg-yellow-400 hover:bg-yellow-500 text-red-900 px-8 py-3 rounded-lg font-semibold transition-colors duration-300"
            >
              Call Emergency: +1-555-BLOOD-911
            </a>
            <a 
              href="/faqs"
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-3 rounded-lg font-semibold transition-colors duration-300"
            >
              View FAQs
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DonatePage;