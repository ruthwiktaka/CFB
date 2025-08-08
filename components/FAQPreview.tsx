'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Plus, Minus, HelpCircle } from 'lucide-react';

const FAQPreview = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const previewFAQs = [
    {
      id: 1,
      question: 'Who can donate blood?',
      answer: 'Generally, healthy individuals aged 18-65 years, weighing at least 50kg (110 lbs), can donate blood. Specific eligibility criteria may vary based on health conditions and recent travel history.'
    },
    {
      id: 2,
      question: 'How often can I donate blood?',
      answer: 'You can donate whole blood every 56 days (8 weeks). For platelets, you can donate every 7 days, up to 24 times per year. This ensures your body has enough time to replenish.'
    },
    {
      id: 3,
      question: 'Is blood donation safe?',
      answer: 'Yes, blood donation is completely safe. We use sterile, single-use equipment for each donor, and the process is conducted by trained medical professionals following strict safety protocols.'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800  mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600  max-w-2xl mx-auto">
            Get answers to common questions about blood donation and our platform.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4 mb-8">
            {previewFAQs.map((faq, index) => (
              <div 
                key={faq.id} 
                className="bg-white  rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-inset"
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="bg-red-100  p-2 rounded-full">
                      <HelpCircle className="h-5 w-5 text-red-600" />
                    </div>
                    <span className="text-lg font-semibold text-gray-800 ">
                      {faq.question}
                    </span>
                  </div>
                  <div className="text-red-600">
                    {openFAQ === index ? (
                      <Minus className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </div>
                </button>
                
                {openFAQ === index && (
                  <div className="px-6 pb-4">
                    <div className="pl-11">
                      <p className="text-gray-600  leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* More FAQs Button */}
          <div className="text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              <HelpCircle className="h-6 w-6" />
              <span>More FAQs</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Quick Tips */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-lg font-semibold text-red-800 mb-2">Before Donation</h3>
              <p className="text-red-700">
                Get adequate sleep, eat a healthy meal, drink plenty of fluids, and avoid alcohol 24 hours before donation.
              </p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">After Donation</h3>
              <p className="text-blue-700">
                Rest for 10-15 minutes, drink fluids, avoid heavy lifting for 24 hours, and eat iron-rich foods.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQPreview;