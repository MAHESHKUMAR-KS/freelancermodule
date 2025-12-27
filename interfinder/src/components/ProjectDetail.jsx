import React, { useState, useEffect } from 'react';
import ProposalForm from './ProposalForm';
import { getStatusColor } from '../utils/statusUtils';

const ProjectDetail = ({ project, onBack, onApply }) => {
  const [showProposalForm, setShowProposalForm] = useState(false);
  const [userProposals, setUserProposals] = useState([]); // In a real app, this would come from props or state
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);

  // Calculate time remaining until deadline
  useEffect(() => {
    const calculateTimeLeft = () => {
      const deadline = new Date(project.deadline);
      const now = new Date();
      const difference = deadline.getTime() - now.getTime();

      if (difference <= 0) {
        setIsExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    };

    const timer = setInterval(() => {
      const timeRemaining = calculateTimeLeft();
      setTimeLeft(timeRemaining);
      setIsExpired(timeRemaining.days <= 0 && timeRemaining.hours <= 0 && timeRemaining.minutes <= 0 && timeRemaining.seconds <= 0);
    }, 1000);

    return () => clearInterval(timer);
  }, [project.deadline]);

  // Check if project is urgent (less than 3 days remaining)
  const isUrgent = timeLeft.days <= 3 && !isExpired;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 flex items-center text-red-600 hover:text-red-800 font-medium"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Back to Projects
        </button>

        {/* Project Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Header with Status and Urgent Indicator */}
          <div className={`p-6 border-b ${isUrgent ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200'}`}>
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-gray-900">{project.title}</h1>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                  {isUrgent && (
                    <span className="px-3 py-1 text-sm font-medium rounded-full bg-red-100 text-red-800">
                      URGENT
                    </span>
                  )}
                </div>
                
                {/* Countdown Timer */}
                <div className={`text-sm ${isUrgent ? 'text-red-600' : 'text-gray-600'} mb-4`}>
                  <span className="font-medium">Deadline:</span> {project.deadline} 
                  {!isExpired && (
                    <span className="ml-2">
                      • Time left: {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
                    </span>
                  )}
                  {isExpired && (
                    <span className="ml-2 text-red-600 font-medium">EXPIRED</span>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                <div className="text-sm text-gray-500 mb-2">Posted: {project.postedDate}</div>
                {showProposalForm ? (
                  <button
                    onClick={() => setShowProposalForm(false)}
                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                ) : (
                  <button
                    onClick={() => setShowProposalForm(true)}
                    disabled={isExpired}
                    className={`px-6 py-3 rounded-md font-medium transition-colors ${
                      isExpired
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                  >
                    {isExpired ? 'Deadline Passed' : 'Apply Now'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Project Description</h2>
                  <p className="text-gray-700 leading-relaxed">{project.description}</p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Required Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, index) => (
                      <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Project Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Budget:</span>
                      <span className="font-medium">${project.minBudget} - ${project.maxBudget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{project.duration} weeks</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Deadline:</span>
                      <span className="font-medium">{project.deadline}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Proposals:</span>
                      <span className="font-medium">{project.applicants}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Application Status</h3>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{project.applicants}</div>
                    <div className="text-sm text-gray-600">proposals received</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Proposal Form */}
        {showProposalForm && (
          <ProposalForm
            project={project}
            onSubmit={async (proposalData) => {
              // In a real app, this would send the proposal to the backend
              console.log('Submitting proposal:', proposalData);
              setUserProposals([...userProposals, proposalData]);
              alert('Proposal submitted successfully!');
              setShowProposalForm(false);
            }}
            onCancel={() => setShowProposalForm(false)}
            userSubmittedProposals={userProposals}
          />
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;