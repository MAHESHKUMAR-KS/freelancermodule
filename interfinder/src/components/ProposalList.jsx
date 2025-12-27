import React, { useState, useMemo } from 'react';
import { getStatusColor, SUBMISSION_STATUSES } from '../utils/statusUtils';

const ProposalList = ({ proposals, onStatusUpdate }) => {
  const [sortBy, setSortBy] = useState('submissionDate'); // 'budget', 'deliveryTime', 'submissionDate'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  // Sample freelancer names for demonstration
  const freelancerNames = [
    'John Smith', 'Sarah Johnson', 'Michael Brown', 'Emily Davis', 
    'David Wilson', 'Jessica Miller', 'Daniel Taylor', 'Lisa Anderson'
  ];

  // Add freelancer names to proposals if not already present
  const proposalsWithNames = useMemo(() => {
    return proposals.map(proposal => ({
      ...proposal,
      freelancerName: proposal.freelancerName || 
        freelancerNames[proposal.id % freelancerNames.length] || 
        `Freelancer ${proposal.id}`
    }));
  }, [proposals]);

  // Sort proposals based on selected criteria
  const sortedProposals = useMemo(() => {
    const sorted = [...proposalsWithNames].sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'budget':
          comparison = parseFloat(a.expectedCost) - parseFloat(b.expectedCost);
          break;
        case 'deliveryTime':
          comparison = parseInt(a.expectedDelivery) - parseInt(b.expectedDelivery);
          break;
        case 'submissionDate':
          comparison = new Date(a.submittedAt) - new Date(b.submittedAt);
          break;
        default:
          comparison = 0;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });
    
    return sorted;
  }, [proposalsWithNames, sortBy, sortOrder]);



  const handleSort = (newSortBy) => {
    if (sortBy === newSortBy) {
      // Toggle sort order if clicking the same column
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // Set new sort column and default to descending
      setSortBy(newSortBy);
      setSortOrder('desc');
    }
  };

  const getSortIndicator = (column) => {
    if (sortBy !== column) return null;
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Received Proposals</h2>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">Sort by:</span>
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [newSortBy, newSortOrder] = e.target.value.split('-');
              setSortBy(newSortBy);
              setSortOrder(newSortOrder);
            }}
            className="px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm"
          >
            <option value="submissionDate-desc">Newest First</option>
            <option value="submissionDate-asc">Oldest First</option>
            <option value="budget-desc">Highest Budget</option>
            <option value="budget-asc">Lowest Budget</option>
            <option value="deliveryTime-desc">Longest Delivery</option>
            <option value="deliveryTime-asc">Shortest Delivery</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('freelancerName')}
              >
                <div className="flex items-center">
                  Freelancer
                  {getSortIndicator('freelancerName')}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('expectedCost')}
              >
                <div className="flex items-center">
                  Proposed Cost
                  {getSortIndicator('expectedCost')}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('expectedDelivery')}
              >
                <div className="flex items-center">
                  Delivery Time
                  {getSortIndicator('expectedDelivery')}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('submissionDate')}
              >
                <div className="flex items-center">
                  Submitted
                  {getSortIndicator('submissionDate')}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedProposals.length > 0 ? (
              sortedProposals.map((proposal) => (
                <tr key={proposal.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{proposal.freelancerName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">${proposal.expectedCost}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{proposal.expectedDelivery} weeks</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">
                      {new Date(proposal.submittedAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(proposal.status || SUBMISSION_STATUSES.SUBMITTED)}`}>
                      {proposal.status || SUBMISSION_STATUSES.SUBMITTED}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => onStatusUpdate && onStatusUpdate(proposal.id, SUBMISSION_STATUSES.VIEWED)}
                        className={`inline-flex items-center px-3 py-1 border text-xs font-medium rounded-md ${
                          (proposal.status === SUBMISSION_STATUSES.VIEWED) 
                            ? 'bg-blue-100 text-blue-800 border-blue-300' 
                            : 'text-blue-700 border-blue-300 hover:bg-blue-50'
                        }`}
                      >
                        Viewed
                      </button>
                      <button
                        onClick={() => onStatusUpdate && onStatusUpdate(proposal.id, SUBMISSION_STATUSES.SHORTLISTED)}
                        className={`inline-flex items-center px-3 py-1 border text-xs font-medium rounded-md ${
                          (proposal.status === SUBMISSION_STATUSES.SHORTLISTED) 
                            ? 'bg-green-100 text-green-800 border-green-300' 
                            : 'text-green-700 border-green-300 hover:bg-green-50'
                        }`}
                      >
                        Shortlisted
                      </button>
                      <button
                        onClick={() => onStatusUpdate && onStatusUpdate(proposal.id, SUBMISSION_STATUSES.REJECTED)}
                        className={`inline-flex items-center px-3 py-1 border text-xs font-medium rounded-md ${
                          (proposal.status === SUBMISSION_STATUSES.REJECTED) 
                            ? 'bg-red-100 text-red-800 border-red-300' 
                            : 'text-red-700 border-red-300 hover:bg-red-50'
                        }`}
                      >
                        Rejected
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center">
                  <p className="text-gray-500">No proposals received yet.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProposalList;