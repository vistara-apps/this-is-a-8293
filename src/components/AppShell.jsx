import React from 'react';
import Sidebar from './Sidebar';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const AppShell = ({ 
  children, 
  currentView, 
  onBackToLanding, 
  onNavigateToBreakdown, 
  onNavigateToFeedback,
  hasProject 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-md bg-surface text-text-primary hover:bg-primary/20 transition-colors duration-200"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <Sidebar 
          currentView={currentView}
          onBackToLanding={onBackToLanding}
          onNavigateToBreakdown={onNavigateToBreakdown}
          onNavigateToFeedback={onNavigateToFeedback}
          hasProject={hasProject}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="lg:ml-64 min-h-screen">
        <main className="container mx-auto px-6 py-8 lg:py-12 max-w-6xl">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;