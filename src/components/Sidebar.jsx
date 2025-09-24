import React from 'react';
import { Home, List, MessageSquare, ChevronRight } from 'lucide-react';

const Sidebar = ({ 
  currentView, 
  onBackToLanding, 
  onNavigateToBreakdown, 
  onNavigateToFeedback, 
  hasProject,
  onClose 
}) => {
  const navigationItems = [
    {
      id: 'landing',
      label: 'Home',
      icon: Home,
      onClick: onBackToLanding,
      active: currentView === 'landing'
    },
    {
      id: 'breakdown',
      label: 'Project Breakdown',
      icon: List,
      onClick: onNavigateToBreakdown,
      active: currentView === 'breakdown',
      disabled: !hasProject
    },
    {
      id: 'feedback',
      label: 'Feedback Guide',
      icon: MessageSquare,
      onClick: onNavigateToFeedback,
      active: currentView === 'feedback'
    }
  ];

  return (
    <div className="h-full bg-surface border-r border-surface shadow-card">
      <div className="p-6">
        <h2 className="text-heading text-text-primary mb-8">
          NextStep Navigator
        </h2>
        
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (!item.disabled) {
                    item.onClick();
                    onClose();
                  }
                }}
                disabled={item.disabled}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-all duration-200 text-left group ${
                  item.active 
                    ? 'bg-primary text-white' 
                    : item.disabled
                    ? 'text-text-secondary cursor-not-allowed opacity-50'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                }`}
              >
                <Icon size={20} />
                <span className="text-body flex-1">{item.label}</span>
                {!item.disabled && (
                  <ChevronRight 
                    size={16} 
                    className={`transition-transform duration-200 ${
                      item.active ? 'rotate-90' : 'group-hover:translate-x-1'
                    }`} 
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;