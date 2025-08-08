import Link from 'next/link';
import { ArrowRight, Target, Eye, Clock } from 'lucide-react';

const AboutPreview = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Call for Blood
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed">
              Call for Blood is a dedicated initiative connecting blood donors with those in urgent need. 
              Since our founding, we've been committed to building a reliable network that saves lives 
              through the simple yet powerful act of blood donation.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Our platform makes it easy for healthy individuals to register as donors and for patients 
              and hospitals to find the blood they need quickly and efficiently.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/about"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                <span>Read More</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Right Content - Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <Target className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Our Mission</h3>
              </div>
              <p className="text-gray-600">
                To create a seamless bridge between blood donors and recipients, ensuring no life is lost due to blood shortage.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Our Vision</h3>
              </div>
              <p className="text-gray-600">
                A world where every person in need of blood has immediate access to safe, quality blood donations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 sm:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">24/7 Service</h3>
              </div>
              <p className="text-gray-600">
                Our platform operates round the clock, connecting donors and recipients whenever the need arises, because emergencies don't wait.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;