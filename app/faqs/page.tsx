'use client';

import { useState } from 'react';
import { Plus, Minus, HelpCircle, Globe, Building2 } from 'lucide-react';
import { mockFAQs } from '@/lib/mockData';

const FAQsPage = () => {
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'website' | 'organization'>('all');

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const filteredFAQs = activeCategory === 'all' 
    ? mockFAQs 
    : mockFAQs.filter(faq => faq.category === activeCategory);

  const organizationFAQs = mockFAQs.filter(faq => faq.category === 'organization');
  const websiteFAQs = mockFAQs.filter(faq => faq.category === 'website');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto">
              Find answers to common questions about blood donation and our platform.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-300 ${
                activeCategory === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Questions
            </button>
            <button
              onClick={() => setActiveCategory('organization')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2 ${
                activeCategory === 'organization'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Building2 className="h-5 w-5" />
              <span>Organization ({organizationFAQs.length})</span>
            </button>
            <button
              onClick={() => setActiveCategory('website')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center space-x-2 ${
                activeCategory === 'website'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Globe className="h-5 w-5" />
              <span>Website ({websiteFAQs.length})</span>
            </button>
          </div>
        </div>
      </section>

      {/* FAQs List */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {filteredFAQs.map((faq) => (
              <div 
                key={faq.id} 
                className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <button
                  className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-inset"
                  onClick={() => toggleFAQ(faq.id)}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-full ${
                      faq.category === 'organization' 
                        ? 'bg-blue-100' 
                        : 'bg-green-100'
                    }`}>
                      {faq.category === 'organization' ? (
                        <Building2 className={`h-5 w-5 ${
                          faq.category === 'organization' 
                            ? 'text-blue-600' 
                            : 'text-green-600'
                        }`} />
                      ) : (
                        <Globe className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                    <span className="text-lg font-semibold text-gray-800 text-left">
                      {faq.question}
                    </span>
                  </div>
                  <div className="text-red-600 flex-shrink-0">
                    {openFAQ === faq.id ? (
                      <Minus className="h-6 w-6" />
                    ) : (
                      <Plus className="h-6 w-6" />
                    )}
                  </div>
                </button>
                
                {openFAQ === faq.id && (
                  <div className="px-6 pb-5">
                    <div className="pl-11">
                      <p className="text-gray-600 leading-relaxed text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No FAQs found
              </h3>
              <p className="text-gray-500">
                Try selecting a different category or check back later.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Additional Help Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Still Need Help?
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Can't find the answer you're looking for? We're here to help you with any questions or concerns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Contact Support</h3>
              <p className="text-gray-600 mb-4">
                Get in touch with our support team for personalized assistance.
              </p>
              <a 
                href="mailto:support@callforblood.org"
                className="text-red-600 hover:text-red-700 font-semibold"
              >
                support@callforblood.org
              </a>
            </div>

            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Visit Our Office</h3>
              <p className="text-gray-600 mb-4">
                Come visit us for in-person assistance and information.
              </p>
              <p className="text-blue-600 font-semibold">
                123 Health St, Medical City, MC 12345
              </p>
            </div>

            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Learn More</h3>
              <p className="text-gray-600 mb-4">
                Explore our about page to learn more about our mission and services.
              </p>
              <a 
                href="/about"
                className="text-green-600 hover:text-green-700 font-semibold"
              >
                About Call for Blood
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Quick Tips for Blood Donation
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-600">
              <h3 className="text-lg font-semibold text-red-800 mb-4">Before Donation</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Get adequate sleep (at least 6-8 hours)</li>
                <li>• Eat a healthy, iron-rich meal</li>
                <li>• Drink plenty of fluids (water, juice)</li>
                <li>• Avoid alcohol for 24 hours prior</li>
                <li>• Bring a valid ID and donor card (if you have one)</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600">
              <h3 className="text-lg font-semibold text-blue-800 mb-4">After Donation</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Rest for 10-15 minutes after donation</li>
                <li>• Drink extra fluids for the next 24 hours</li>
                <li>• Avoid heavy lifting or vigorous exercise</li>
                <li>• Eat iron-rich foods to help replenish</li>
                <li>• Keep the bandage on for several hours</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQsPage;