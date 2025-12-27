import React, { useState, useMemo } from 'react';
import ProjectList from './ProjectList';
import { PROJECT_STATUSES } from '../utils/statusUtils';

const ProjectListPage = () => {
  // Sample projects data - in a real app, this would come from an API
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'Web Application Development',
      description: 'Need a full-stack web application with React frontend and Node.js backend.',
      skills: ['React', 'Node.js', 'MongoDB', 'Express'],
      minBudget: 2000,
      maxBudget: 5000,
      duration: 8,
      deadline: '2024-12-31',
      status: PROJECT_STATUSES.OPEN,
      postedDate: '2024-11-15',
      applicants: 12
    },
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
    },
    {
      id: 3,
      title: 'Content Writing',
      description: 'Need SEO-optimized content for a tech blog covering AI and machine learning topics.',
      skills: ['Content Writing', 'SEO', 'AI', 'Machine Learning'],
      minBudget: 500,
      maxBudget: 1000,
      duration: 2,
      deadline: '2024-12-15',
      status: PROJECT_STATUSES.COMPLETED,
      postedDate: '2024-10-20',
      applicants: 15
    },
    {
      id: 4,
      title: 'E-commerce Website',
      description: 'Looking for a developer to build a custom e-commerce website with payment integration.',
      skills: ['React', 'Node.js', 'Stripe', 'MongoDB'],
      minBudget: 3000,
      maxBudget: 7000,
      duration: 10,
      deadline: '2024-12-28',
      status: PROJECT_STATUSES.OPEN,
      postedDate: '2024-11-20',
      applicants: 5
    },
    {
      id: 5,
      title: 'Data Analysis Dashboard',
      description: 'Need a dashboard to visualize sales data with interactive charts and reports.',
      skills: ['Python', 'Django', 'D3.js', 'PostgreSQL'],
      minBudget: 2500,
      maxBudget: 4500,
      duration: 6,
      deadline: '2024-12-25',
      status: PROJECT_STATUSES.OPEN,
      postedDate: '2024-11-18',
      applicants: 9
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
          <h1 className="text-2xl font-bold text-gray-900">View Projects</h1>
          <p className="text-gray-600">Browse all available projects</p>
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

export default ProjectListPage;