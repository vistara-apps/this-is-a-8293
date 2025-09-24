import React, { useState } from 'react';
import AppShell from './components/AppShell';
import LandingPage from './components/LandingPage';
import ProjectForm from './components/ProjectForm';
import ProjectBreakdown from './components/ProjectBreakdown';
import FeedbackGuide from './components/FeedbackGuide';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [projectData, setProjectData] = useState(null);
  const [breakdown, setBreakdown] = useState(null);

  const handleStartPlanning = () => {
    setCurrentView('form');
  };

  const handleFormSubmit = (data) => {
    setProjectData(data);
    // Generate MECE breakdown based on project data
    const generatedBreakdown = generateMECEBreakdown(data);
    setBreakdown(generatedBreakdown);
    setCurrentView('breakdown');
  };

  const handleNavigateToFeedback = () => {
    setCurrentView('feedback');
  };

  const handleNavigateToBreakdown = () => {
    setCurrentView('breakdown');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
    setProjectData(null);
    setBreakdown(null);
  };

  const generateMECEBreakdown = (data) => {
    const categories = {
      product: {
        title: 'Product Development',
        description: 'Core features and functionality improvements',
        items: [
          { id: 1, task: 'Define MVP feature set', completed: false },
          { id: 2, task: 'Create user journey map', completed: false },
          { id: 3, task: 'Design core user interface', completed: false },
          { id: 4, task: 'Set up basic analytics tracking', completed: false },
        ]
      },
      growth: {
        title: 'Growth & Marketing',
        description: 'User acquisition and retention strategies',
        items: [
          { id: 5, task: 'Create social media presence', completed: false },
          { id: 6, task: 'Write 3 blog posts about your niche', completed: false },
          { id: 7, task: 'Research target audience demographics', completed: false },
          { id: 8, task: 'Set up email newsletter', completed: false },
        ]
      },
      monetization: {
        title: 'Monetization',
        description: 'Revenue generation and business model',
        items: [
          { id: 9, task: 'Research 3 payment gateways', completed: false },
          { id: 10, task: 'Define pricing strategy', completed: false },
          { id: 11, task: 'Create subscription tiers', completed: false },
          { id: 12, task: 'Set up basic financial tracking', completed: false },
        ]
      },
      validation: {
        title: 'Market Validation',
        description: 'Proof of concept and user feedback',
        items: [
          { id: 13, task: 'Interview 5 potential users', completed: false },
          { id: 14, task: 'Create landing page for validation', completed: false },
          { id: 15, task: 'Run small-scale user testing', completed: false },
          { id: 16, task: 'Analyze competitor strategies', completed: false },
        ]
      },
      operations: {
        title: 'Operations & Infrastructure',
        description: 'Technical and business operations setup',
        items: [
          { id: 17, task: 'Set up project management system', completed: false },
          { id: 18, task: 'Create documentation structure', completed: false },
          { id: 19, task: 'Implement backup and security measures', completed: false },
          { id: 20, task: 'Establish customer support process', completed: false },
        ]
      }
    };

    return categories;
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage onStartPlanning={handleStartPlanning} />;
      case 'form':
        return <ProjectForm onSubmit={handleFormSubmit} />;
      case 'breakdown':
        return (
          <ProjectBreakdown 
            breakdown={breakdown} 
            setBreakdown={setBreakdown}
            onNavigateToFeedback={handleNavigateToFeedback}
          />
        );
      case 'feedback':
        return (
          <FeedbackGuide 
            onNavigateToBreakdown={handleNavigateToBreakdown}
          />
        );
      default:
        return <LandingPage onStartPlanning={handleStartPlanning} />;
    }
  };

  return (
    <AppShell 
      currentView={currentView}
      onBackToLanding={handleBackToLanding}
      onNavigateToBreakdown={handleNavigateToBreakdown}
      onNavigateToFeedback={handleNavigateToFeedback}
      hasProject={!!projectData}
    >
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;