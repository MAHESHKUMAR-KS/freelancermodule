import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Application Title on the left */}
        <div className="flex items-center">
          <Link to="/" className="text-xl font-bold text-gray-900 hover:text-red-600 transition-colors">
            <h1 className="text-xl font-bold">Freelance & Tender Management</h1>
          </Link>
        </div>
        

      </div>
    </nav>
  );
};

export default Navigation;