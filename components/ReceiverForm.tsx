'use client';

import { useState } from 'react';
import { User, Mail, Droplet, MapPin, Search } from 'lucide-react';
import { bloodGroups } from '@/lib/mockData';

interface ReceiverFormData {
  name: string;
  email: string;
  bloodGroupNeeded: string;
  location: string;
}

const ReceiverForm = () => {
  const [formData, setFormData] = useState<ReceiverFormData>({
    name: '',
    email: '',
    bloodGroupNeeded: '',
    location: ''
  });

  const [errors, setErrors] = useState<Partial<ReceiverFormData>>({});
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<ReceiverFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.bloodGroupNeeded) {
      newErrors.bloodGroupNeeded = 'Blood group is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSearching(true);
    
    // Simulate search API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock search results
    const mockResults = [
      {
        id: '1',
        name: 'John Smith',
        age: 28,
        bloodGroup: formData.bloodGroupNeeded,
        location: formData.location || 'New York, NY',
        compatibility: 100,
        lastDonation: '3 months ago',
        phone: '+1234567890'
      },
      {
        id: '2',
        name: 'Sarah Johnson',
        age: 32,
        bloodGroup: formData.bloodGroupNeeded,
        location: formData.location || 'Los Angeles, CA',
        compatibility: 95,
        lastDonation: '2 months ago',
        phone: '+1234567891'
      },
      {
        id: '3',
        name: 'Michael Brown',
        age: 25,
        bloodGroup: formData.bloodGroupNeeded,
        location: formData.location || 'Chicago, IL',
        compatibility: 90,
        lastDonation: '4 months ago',
        phone: '+1234567892'
      }
    ];

    setSearchResults(mockResults);
    setIsSearching(false);
    setHasSearched(true);
  };

  const handleInputChange = (field: keyof ReceiverFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleContactDonor = (donor: any) => {
    // Simulate contacting a donor
    alert(`Contact request sent to ${donor.name}. They will receive your information and contact you directly if available to donate.`);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Find a Blood Donor</h2>
        <p className="text-gray-600">Search for available blood donors in your area.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 mb-8">
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <User className="inline h-4 w-4 mr-1" />
            Your Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your name"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <Mail className="inline h-4 w-4 mr-1" />
            Email Address *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your email address"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Blood Group and Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <Droplet className="inline h-4 w-4 mr-1" />
              Blood Group Needed *
            </label>
            <select
              value={formData.bloodGroupNeeded}
              onChange={(e) => handleInputChange('bloodGroupNeeded', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors ${
                errors.bloodGroupNeeded ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select blood group needed</option>
              {bloodGroups.map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
            {errors.bloodGroupNeeded && <p className="text-red-500 text-sm mt-1">{errors.bloodGroupNeeded}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <MapPin className="inline h-4 w-4 mr-1" />
              Location (Optional)
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
              placeholder="Enter your city/area"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSearching}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg transition-colors duration-300 flex items-center justify-center space-x-2"
        >
          {isSearching ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Searching...</span>
            </>
          ) : (
            <>
              <Search className="h-5 w-5" />
              <span>Search for Donors</span>
            </>
          )}
        </button>
      </form>

      {/* Search Results */}
      {hasSearched && (
        <div className="border-t pt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            {searchResults.length > 0 ? 'Available Donors' : 'No Donors Found'}
          </h3>
          
          {searchResults.length > 0 ? (
            <div className="space-y-4">
              {searchResults.map((donor) => (
                <div key={donor.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center">
                          <span className="text-red-600 font-bold text-lg">{donor.bloodGroup}</span>
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-gray-800">{donor.name}</h4>
                          <p className="text-gray-600">Age: {donor.age}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{donor.location}</span>
                        </div>
                        <div>
                          <span className="font-medium">Last Donation:</span> {donor.lastDonation}
                        </div>
                        <div>
                          <span className="font-medium">Compatibility:</span> 
                          <span className="text-green-600 ml-1">{donor.compatibility}%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 md:mt-0 md:ml-6">
                      <button
                        onClick={() => handleContactDonor(donor)}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300"
                      >
                        Contact Donor
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h4 className="text-lg font-semibold text-gray-600 mb-2">No donors found</h4>
              <p className="text-gray-500 mb-4">
                No donors with blood group {formData.bloodGroupNeeded} were found in your area.
              </p>
              <button
                onClick={() => {
                  setHasSearched(false);
                  setSearchResults([]);
                }}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Try a different search
              </button>
            </div>
          )}
        </div>
      )}

      {/* Emergency Notice */}
      {hasSearched && searchResults.length > 0 && (
        <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 text-sm">
            <strong>Emergency Notice:</strong> For immediate medical emergencies, please contact your local hospital or emergency services directly. 
            This platform is designed for planned blood donation coordination.
          </p>
        </div>
      )}
    </div>
  );
};

export default ReceiverForm;