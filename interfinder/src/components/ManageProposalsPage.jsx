import React, { useState } from 'react';
import ProposalList from './ProposalList';
import { SUBMISSION_STATUSES } from '../utils/statusUtils';

const ManageProposalsPage = () => {
  // Sample proposals data - in a real app, this would come from an API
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

  const handleStatusUpdate = (proposalId, newStatus) => {
    setProposals(prevProposals =>
      prevProposals.map(proposal =>
        proposal.id === proposalId
          ? { ...proposal, status: newStatus }
          : proposal
      )
    );
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] flex-1 p-6">
      <div className="flex-1 max-w-7xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Manage Proposals</h1>
          <p className="text-gray-600">Review and manage proposals for your projects</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <ProposalList
            proposals={proposals}
            onStatusUpdate={handleStatusUpdate}
          />
        </div>
      </div>
    </div>
  );
};

export default ManageProposalsPage;