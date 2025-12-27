import React from 'react';
import QuickNavigation from './QuickNavigation';
import Dashboard from './Dashboard';

const LandingPage = () => {
  // For the landing page, we'll just use a simple navigation that sets active state
  // but the actual navigation will be handled by the QuickNavigation component
  const handleNavigate = (tab) => {
    // This function can be used to handle any state changes if needed
    console.log('Navigating to:', tab);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] flex-1 p-6">
      <div className="flex-1 max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Freelance & Tender Management</h1>
          <p className="text-gray-600">Manage your projects, tenders, and freelance opportunities</p>
        </div>

        {/* Quick Navigation */}
        <QuickNavigation onNavigate={handleNavigate} />
        
        {/* Dashboard */}
        <div className="mt-8">
          <Dashboard />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;