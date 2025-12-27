import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import FreelanceTenderModule from './components/FreelanceTenderModule';
import Navigation from './components/Navigation';
import ProjectFormPage from './components/ProjectFormPage';
import ProjectListPage from './components/ProjectListPage';
import DashboardPage from './components/DashboardPage';
import ManageProposalsPage from './components/ManageProposalsPage';
import OpenProjectsPage from './components/OpenProjectsPage';
import InProgressProjectsPage from './components/InProgressProjectsPage';
import LandingPage from './components/LandingPage';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <div className="flex flex-col min-h-screen">
          <Navigation />
          <div className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/post-project" element={<ProjectFormPage />} />
              <Route path="/view-projects" element={<ProjectListPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/manage-proposals" element={<ManageProposalsPage />} />
              <Route path="/open-projects" element={<OpenProjectsPage />} />
              <Route path="/in-progress-projects" element={<InProgressProjectsPage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App
