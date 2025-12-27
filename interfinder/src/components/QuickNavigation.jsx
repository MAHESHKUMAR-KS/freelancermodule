import React from 'react';
import { useNavigate } from 'react-router-dom';

const QuickNavigation = ({ onNavigate }) => {
  const navigate = useNavigate();
  const navigationItems = [
    {
      id: 'post-project',
      title: 'Post Project',
      subtitle: 'Create new',
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
        </svg>
      )
    },
    {
      id: 'view-projects',
      title: 'View Projects',
      subtitle: 'Browse all',
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
        </svg>
      )
    },
    {
      id: 'manage-proposals',
      title: 'Manage Proposals',
      subtitle: 'Submissions',
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
      )
    },
    {
      id: 'open',
      title: 'Open Projects',
      subtitle: 'Active',
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
        </svg>
      )
    },
    {
      id: 'in progress',
      title: 'In Progress',
      subtitle: 'Working',
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      )
    }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Navigation</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              switch(item.id) {
                case 'post-project':
                  navigate('/post-project');
                  break;
                case 'view-projects':
                  navigate('/view-projects');
                  break;
                case 'manage-proposals':
                  navigate('/manage-proposals');
                  break;
                case 'open':
                  navigate('/open-projects');
                  break;
                case 'in progress':
                  navigate('/in-progress-projects');
                  break;
                default:
                  onNavigate(item.id);
                  break;
              }
            }}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-3">
                {item.icon}
              </div>
              <h3 className="text-sm font-medium text-gray-900">{item.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{item.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickNavigation;