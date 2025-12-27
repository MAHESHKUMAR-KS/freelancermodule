import React, { useState } from 'react';
import ProjectList from './ProjectList';
import { PROJECT_STATUSES } from '../utils/statusUtils';

const InProgressProjectsPage = () => {
  // Sample projects data - in a real app, this would come from an API
  const [projects, setProjects] = useState([
    {
      id: 2,
      title: 'Mobile App Design',
      description: 'Looking for a mobile app designer to create UI/UX for iOS and Android applications.',
      skills: ['UI/UX', 'Figma', 'Mobile Design'],
      minBudget: 1500,
      maxBudget: 3000,
      duration: 4,
      deadline: '2024-12-20',
      status: PROJECT_STATUSES.IN_PROGRESS,
      postedDate: '2024-11-10',
      applicants: 8
    }
  ]);

  const updateProjectStatus = (id, newStatus) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, status: newStatus } : project
    ));
  };

  const handleViewProjectDetail = (project) => {
    // In a real app, you might navigate to a project detail page
    console.log('Viewing project:', project);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] flex-1 p-6">
      <div className="flex-1 max-w-7xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">In Progress Projects</h1>
          <p className="text-gray-600">Browse projects currently in progress</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <ProjectList 
            projects={projects}
            onStatusChange={updateProjectStatus}
            onViewDetail={handleViewProjectDetail}
          />
        </div>
      </div>
    </div>
  );
};

export default InProgressProjectsPage;