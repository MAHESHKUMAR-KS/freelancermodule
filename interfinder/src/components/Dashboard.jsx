import React, { useState, useEffect } from 'react';
import { getStatusColor, PROJECT_STATUSES, SUBMISSION_STATUSES } from '../utils/statusUtils';

const Dashboard = () => {
  // Sample data for demonstration
  const [projectsPosted, setProjectsPosted] = useState([
    {
      id: 1,
      title: 'Web Application Development',
      status: 'Open',
      applicants: 12,
      deadline: '2024-12-31',
      budget: '$2,000 - $5,000'
    },
    {
      id: 2,
      title: 'Mobile App Design',
      status: PROJECT_STATUSES.IN_PROGRESS,
      applicants: 8,
      deadline: '2024-12-20',
      budget: '$1,500 - $3,000'
    },
    {
      id: 4,
      title: 'E-commerce Website',
      status: 'Open',
      applicants: 5,
      deadline: '2024-12-28',
      budget: '$3,000 - $7,000'
    }
  ]);

  const [appliedProjects, setAppliedProjects] = useState([
    {
      id: 3,
      title: 'Content Writing',
      status: SUBMISSION_STATUSES.SHORTLISTED,
      deadline: '2024-12-15',
      appliedDate: '2024-11-25',
      budget: '$500 - $1,000'
    },
    {
      id: 5,
      title: 'Data Analysis Dashboard',
      status: SUBMISSION_STATUSES.SUBMITTED,
      deadline: '2024-12-25',
      appliedDate: '2024-11-30',
      budget: '$2,500 - $4,500'
    }
  ]);

  const [upcomingDeadlines, setUpcomingDeadlines] = useState([
    {
      id: 1,
      title: 'Web Application Development',
      deadline: '2024-12-31',
      daysLeft: 7,
      type: 'project'
    },
    {
      id: 5,
      title: 'Data Analysis Dashboard',
      deadline: '2024-12-25',
      daysLeft: 1,
      type: 'application'
    }
  ]);

  // Calculate stats
  const stats = {
    totalProjectsPosted: projectsPosted.length,
    totalApplicants: projectsPosted.reduce((sum, project) => sum + project.applicants, 0),
    totalProjectsApplied: appliedProjects.length,
    activeApplications: appliedProjects.filter(app => app.status !== SUBMISSION_STATUSES.REJECTED).length
  };

  // Get urgent deadlines (less than 3 days)
  const urgentDeadlines = upcomingDeadlines.filter(deadline => deadline.daysLeft <= 3);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">User Dashboard</h2>
        <p className="text-gray-600 mt-2">Track your projects, applications, and important deadlines</p>
      </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-100 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Projects Posted</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalProjectsPosted}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-100 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Applicants</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalApplicants}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-100 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Applications Sent</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalProjectsApplied}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-100 rounded-md flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Applications</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.activeApplications}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Posted Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-red-700">Projects Posted</h2>
            <span className="text-sm text-gray-500">{projectsPosted.length} projects</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applicants</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deadline</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Budget</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {projectsPosted.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{project.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        project.status === 'Open' ? 'bg-green-100 text-green-800' :
                        project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        project.status === 'Completed' ? 'bg-purple-100 text-purple-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {project.applicants} applicants
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {project.deadline}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {project.budget}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Projects Applied Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-red-700">Projects Applied To</h2>
              <span className="text-sm text-gray-500">{appliedProjects.length} applications</span>
            </div>
            
            <div className="space-y-4">
              {appliedProjects.map((project) => (
                <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900">{project.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">Applied on {project.appliedDate}</p>
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      getStatusColor(project.status)
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Budget: {project.budget}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-red-700">Upcoming Deadlines</h2>
              <span className="text-sm text-gray-500">{upcomingDeadlines.length} deadlines</span>
            </div>
            
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline) => (
                <div 
                  key={deadline.id} 
                  className={`border rounded-lg p-4 ${
                    deadline.daysLeft <= 3 
                      ? 'border-red-200 bg-red-50' 
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900">{deadline.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {deadline.type === 'project' ? 'Project deadline' : 'Application deadline'}
                      </p>
                    </div>
                    <div className={`text-sm font-medium ${
                      deadline.daysLeft <= 3 ? 'text-red-600' : 'text-gray-700'
                    }`}>
                      {deadline.daysLeft} days
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    {deadline.deadline}
                  </div>
                  
                  {deadline.daysLeft <= 3 && (
                    <div className="mt-2 flex items-center">
                      <svg className="w-4 h-4 text-red-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                      </svg>
                      <span className="text-xs text-red-600 font-medium">Urgent deadline</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {urgentDeadlines.length > 0 && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Urgent Action Required</h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>You have {urgentDeadlines.length} deadline{urgentDeadlines.length !== 1 ? 's' : ''} coming up in the next 3 days.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
    </div>
  );
};

export default Dashboard;