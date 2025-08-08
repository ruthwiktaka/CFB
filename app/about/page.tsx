import { Target, Eye, Clock, Users, Heart, Award, Globe } from 'lucide-react';

const AboutPage = () => {
  const milestones = [
    {
      year: '2020',
      title: 'Foundation',
      description: 'Call for Blood was founded with a mission to connect blood donors with those in need.'
    },
    {
      year: '2021',
      title: 'First 100 Donors',
      description: 'Reached our first milestone of 100 registered donors and conducted 10 successful drives.'
    },
    {
      year: '2022',
      title: 'Digital Platform Launch',
      description: 'Launched our comprehensive digital platform to streamline the donor-recipient matching process.'
    },
    {
      year: '2023',
      title: '1000 Lives Saved',
      description: 'Celebrated saving over 1000 lives through successful blood donations and emergency responses.'
    },
    {
      year: '2024',
      title: 'Community Expansion',
      description: 'Expanded our network to serve multiple cities and partnered with major hospitals.'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We believe in the power of human kindness and the impact of selfless giving.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building strong communities where everyone looks out for one another.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Maintaining the highest standards in safety, quality, and service delivery.'
    },
    {
      icon: Globe,
      title: 'Accessibility',
      description: 'Making blood donation accessible and convenient for everyone, everywhere.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Call for Blood
            </h1>
            <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto">
              Connecting hearts, saving lives, and building a community where no one suffers due to blood shortage.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-red-100 p-4 rounded-full">
                  <Target className="h-8 w-8 text-red-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To create a seamless, efficient, and reliable platform that connects blood donors with recipients, 
                ensuring that no life is lost due to blood shortage. We strive to make blood donation accessible, 
                safe, and convenient while building a community of lifesavers.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-blue-100 p-4 rounded-full">
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                A world where every person in need of blood has immediate access to safe, quality blood donations. 
                We envision communities where blood donation is a natural part of civic responsibility and where 
                technology bridges the gap between those who can give and those who need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Journey
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From a small initiative to a life-saving platform, here's how we've grown to impact thousands of lives.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-red-200 h-full hidden md:block"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:pl-8'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-red-600">
                      <div className="text-2xl font-bold text-red-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex w-2/12 justify-center">
                    <div className="w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These values guide everything we do and shape our commitment to serving our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={value.title} className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-red-100 max-w-2xl mx-auto">
              Together, we've achieved remarkable milestones in saving lives and building community.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-yellow-300">1,200+</div>
              <div className="text-red-100">Lives Saved</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-yellow-300">800+</div>
              <div className="text-red-100">Active Donors</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-yellow-300">150+</div>
              <div className="text-red-100">Events Organized</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-yellow-300">50+</div>
              <div className="text-red-100">Partner Hospitals</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Join Our Mission
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Be part of our life-saving community. Whether you want to donate blood or help someone find a donor, 
            your participation makes a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <Heart className="h-6 w-6" />
              <span>Become a Donor</span>
            </a>
            <a
              href="/gallery"
              className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300"
            >
              View Our Events
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;