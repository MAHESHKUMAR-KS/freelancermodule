import React from 'react';
import Dashboard from './Dashboard';

const DashboardPage = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] flex-1 p-6">
      <div className="flex-1 max-w-7xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Overview of your projects and activities</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <Dashboard />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;