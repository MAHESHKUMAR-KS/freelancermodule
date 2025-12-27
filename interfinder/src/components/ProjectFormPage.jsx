import React from 'react';
import ProjectForm from './ProjectForm';
import { PROJECT_STATUSES } from '../utils/statusUtils';

const ProjectFormPage = () => {
  const handleProjectSubmit = (projectData) => {
    // In a real app, you would typically send this data to an API
    console.log('Project submitted:', projectData);
    alert('Project submitted successfully!');
    // Redirect or update UI as needed
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] flex-1 p-6">
      <div className="flex-1 max-w-4xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Post New Project</h1>
          <p className="text-gray-600">Create a new project for freelancers to bid on</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <ProjectForm onSubmit={handleProjectSubmit} />
        </div>
      </div>
    </div>
  );
};

export default ProjectFormPage;