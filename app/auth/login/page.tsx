'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, Activity, ArrowRight, User, Shield } from 'lucide-react';

const LoginSelectionPage = () => {
  const [selectedType, setSelectedType] = useState<'donor' | 'patient' | null>(null);

  const userTypes = [
    {
      type: 'donor' as const,
      title: 'Donor Login',
      description: 'Access your donor dashboard and manage your blood donation profile',
      icon: Heart,
      bgColor: 'from-red-500 to-red-600',
      hoverColor: 'hover:from-red-600 hover:to-red-700',
      iconColor: 'text-red-600',
      buttonText: 'Login as Donor',
      loginPath: '/auth/donor-login',
      registerPath: '/donate',
      features: [
        'View donation history',
        'Update availability status',
        'Receive donation requests',
        'Track impact & statistics'
      ]
    },
    {
      type: 'patient' as const,
      title: 'Patient Login',
      description: 'Access your patient dashboard and manage emergency blood requests',
      icon: Activity,
      bgColor: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700',
      iconColor: 'text-blue-600',
      buttonText: 'Login as Patient',
      loginPath: '/auth/patient-login',
      registerPath: '/auth/patient-signup',
      features: [
        'Request emergency blood',
        'Find nearby donors',
        'Track request status',
        'Manage medical profile'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Heart className="h-12 w-12 text-red-600 mr-3 fill-current" />
            <h1 className="text-4xl font-bold text-gray-800">Welcome Back</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your account type to access your personalized dashboard and continue saving lives.
          </p>
        </div>

        {/* User Type Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {userTypes.map((userType) => {
            const IconComponent = userType.icon;
            const isSelected = selectedType === userType.type;
            
            return (
              <div
                key={userType.type}
                className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 overflow-hidden ${
                  isSelected 
                    ? 'border-gray-400 shadow-xl transform scale-105' 
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-xl hover:transform hover:scale-102'
                }`}
              >
                {/* Background Gradient */}
                <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${userType.bgColor}`}></div>
                
                <div className="p-8">
                  {/* Icon & Title */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`p-4 rounded-full bg-gray-50 ${userType.iconColor}`}>
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">{userType.title}</h2>
                      <p className="text-gray-600">{userType.description}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Features Available:</h3>
                    <ul className="space-y-2">
                      {userType.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${userType.bgColor}`}></div>
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Link
                      href={userType.loginPath}
                      className={`w-full bg-gradient-to-r ${userType.bgColor} ${userType.hoverColor} text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl group`}
                    >
                      <User className="h-5 w-5" />
                      <span>{userType.buttonText}</span>
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    
                    <Link
                      href={userType.registerPath}
                      className={`w-full border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 py-3 px-6 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2`}
                    >
                      <span>New {userType.type}? Register here</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Admin Login Section */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Shield className="h-6 w-6 text-yellow-600" />
            <h3 className="text-lg font-semibold text-gray-800">System Administrator</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Access administrative dashboard to manage the platform and monitor operations.
          </p>
          <Link
            href="/admin-login"
            className="inline-flex items-center space-x-2 bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
          >
            <Shield className="h-5 w-5" />
            <span>Admin Login</span>
          </Link>
        </div>

        {/* Footer Links */}
        <div className="text-center mt-8 space-y-2">
          <Link href="/" className="text-gray-600 hover:text-gray-800 font-medium">
            ← Back to Home
          </Link>
          <p className="text-gray-500 text-sm">
            Need help? Contact: support@callforblood.org
          </p>
        </div>

        {/* Emergency Notice */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Heart className="h-5 w-5 text-red-600" />
            <h4 className="text-red-800 font-semibold">Emergency Blood Needs</h4>
          </div>
          <p className="text-red-700 text-sm">
            For immediate medical emergencies, call 911 or go to the nearest emergency room. 
            This platform is for planned blood donation coordination.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginSelectionPage;