import React, { useState, useEffect } from 'react';
import ProjectForm from './ProjectForm';
import ProjectList from './ProjectList';
import ProjectDetail from './ProjectDetail';
import ProposalList from './ProposalList';
import Dashboard from './Dashboard';
import QuickNavigation from './QuickNavigation';
import { PROJECT_STATUSES, SUBMISSION_STATUSES } from '../utils/statusUtils';

const FreelanceTenderModule = () => {
  const [activeTab, setActiveTab] = useState('post-project');
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Sample proposals data
  const [proposals, setProposals] = useState([
    {
      id: 1,
      projectId: 1,
      expectedCost: 2500,
      expectedDelivery: 6,
      submittedAt: '2024-11-20T10:30:00Z',
      status: SUBMISSION_STATUSES.SUBMITTED,
    },
    {
      id: 2,
      projectId: 1,
      expectedCost: 2200,
      expectedDelivery: 7,
      submittedAt: '2024-11-21T14:15:00Z',
      status: SUBMISSION_STATUSES.VIEWED,
    },
    {
      id: 3,
      projectId: 2,
      expectedCost: 1800,
      expectedDelivery: 3,
      submittedAt: '2024-11-22T09:45:00Z',
      status: SUBMISSION_STATUSES.SHORTLISTED,
    },
    {
      id: 4,
      projectId: 1,
      expectedCost: 3000,
      expectedDelivery: 5,
      submittedAt: '2024-11-23T16:20:00Z',
      status: SUBMISSION_STATUSES.REJECTED,
    }
  ]);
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

  const handleProjectSubmit = (projectData) => {
    const newProject = {
      id: projects.length + 1,
      ...projectData,
      postedDate: new Date().toISOString().split('T')[0],
      applicants: 0
    };
    setProjects([newProject, ...projects]);
    setActiveTab('view-projects');
  };

  const updateProjectStatus = (id, newStatus) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, status: newStatus } : project
    ));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case PROJECT_STATUSES.OPEN: return 'bg-green-100 text-green-800';
      case PROJECT_STATUSES.IN_PROGRESS: return 'bg-blue-100 text-blue-800';
      case PROJECT_STATUSES.COMPLETED: return 'bg-purple-100 text-purple-800';
      case PROJECT_STATUSES.CLOSED: return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewProjectDetail = (project) => {
    setSelectedProject(project);
  };

  const handleBackToList = () => {
    setSelectedProject(null);
  };

  const handleApply = (projectId) => {
    alert(`Applied to project ${projectId}!`);
    // Here you would typically handle the application logic
  };

  const handleStatusUpdate = (proposalId, newStatus) => {
    setProposals(prevProposals =>
      prevProposals.map(proposal =>
        proposal.id === proposalId
          ? { ...proposal, status: newStatus }
          : proposal
      )
    );
  };

  const filteredProjects = projects.filter(project => {
    if (activeTab === 'view-projects' || activeTab === 'dashboard' || activeTab === 'manage-proposals') return true;
        
    // Map tab names to project statuses
    switch(activeTab) {
      case 'open':
        return project.status === PROJECT_STATUSES.OPEN;
      case 'in progress':
        return project.status === PROJECT_STATUSES.IN_PROGRESS;
      case 'closed':
        return project.status === PROJECT_STATUSES.CLOSED;
      case 'completed':
        return project.status === PROJECT_STATUSES.COMPLETED;
      default:
        return project.status.toLowerCase().includes(activeTab);
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Freelance & Tender Management</h1>
          <p className="text-gray-600">Manage your projects, tenders, and freelance opportunities</p>
        </div>

        <QuickNavigation onNavigate={setActiveTab} />

        {/* Main Content Area */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col min-h-[600px]">
          {activeTab === 'post-project' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Create New Project</h2>
              <ProjectForm onSubmit={handleProjectSubmit} />
            </div>
          )}

          {activeTab !== 'post-project' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  {activeTab === 'view-projects' ? 'All Projects' : 
                   activeTab === 'open' ? 'Open Projects' : 
                   activeTab === 'in progress' ? 'In Progress Projects' : 
                   'Projects'}
                </h2>
                <div className="text-sm text-gray-500">
                  Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
                </div>
              </div>

              {selectedProject ? (
                <ProjectDetail 
                  project={selectedProject}
                  onBack={handleBackToList}
                  onApply={handleApply}
                />
              ) : activeTab === 'dashboard' ? (
                <Dashboard />
              ) : activeTab === 'manage-proposals' ? (
                <ProposalList
                  proposals={proposals}
                  onStatusUpdate={handleStatusUpdate}
                />
              ) : (
                <ProjectList 
                  projects={filteredProjects}
                  onStatusChange={updateProjectStatus}
                  onViewDetail={handleViewProjectDetail}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FreelanceTenderModule;