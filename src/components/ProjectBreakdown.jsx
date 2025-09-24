import React, { useState } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Checkbox from './ui/Checkbox';
import Accordion from './ui/Accordion';
import { MessageSquare, CheckCircle, Circle } from 'lucide-react';

const ProjectBreakdown = ({ breakdown, setBreakdown, onNavigateToFeedback }) => {
  const [expandedCategories, setExpandedCategories] = useState(
    Object.keys(breakdown || {}).reduce((acc, key) => ({ ...acc, [key]: true }), {})
  );

  const handleTaskToggle = (categoryKey, taskId) => {
    setBreakdown(prev => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        items: prev[categoryKey].items.map(item =>
          item.id === taskId ? { ...item, completed: !item.completed } : item
        )
      }
    }));
  };

  const toggleCategory = (categoryKey) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryKey]: !prev[categoryKey]
    }));
  };

  const getCompletionStats = () => {
    if (!breakdown) return { completed: 0, total: 0 };
    
    let completed = 0;
    let total = 0;
    
    Object.values(breakdown).forEach(category => {
      category.items.forEach(item => {
        total++;
        if (item.completed) completed++;
      });
    });
    
    return { completed, total };
  };

  const { completed, total } = getCompletionStats();
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  if (!breakdown) {
    return (
      <div className="text-center">
        <p className="text-text-secondary">No breakdown available</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-lg animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-md">
        <h1 className="text-display text-text-primary">Your Action Plan</h1>
        <p className="text-body text-text-secondary">
          A comprehensive breakdown of your next steps, organized by category
        </p>
      </div>

      {/* Progress Overview */}
      <Card>
        <div className="space-y-md">
          <div className="flex items-center justify-between">
            <h2 className="text-heading text-text-primary">Progress Overview</h2>
            <span className="text-body text-text-secondary">
              {completed} of {total} tasks completed
            </span>
          </div>
          
          <div className="w-full bg-surface rounded-lg h-3">
            <div 
              className="bg-accent h-3 rounded-lg transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          
          <div className="text-center">
            <span className="text-2xl font-bold text-accent">{completionPercentage}%</span>
            <span className="text-text-secondary ml-2">Complete</span>
          </div>
        </div>
      </Card>

      {/* Action Categories */}
      <div className="space-y-md">
        {Object.entries(breakdown).map(([categoryKey, category]) => {
          const categoryCompleted = category.items.filter(item => item.completed).length;
          const categoryTotal = category.items.length;
          const categoryPercentage = categoryTotal > 0 ? Math.round((categoryCompleted / categoryTotal) * 100) : 0;

          return (
            <Accordion
              key={categoryKey}
              title={category.title}
              subtitle={`${categoryCompleted}/${categoryTotal} tasks • ${categoryPercentage}% complete`}
              description={category.description}
              isExpanded={expandedCategories[categoryKey]}
              onToggle={() => toggleCategory(categoryKey)}
            >
              <div className="space-y-sm">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-start space-x-sm p-md rounded-md transition-all duration-200 hover:bg-surface/50 ${
                      item.completed ? 'opacity-75' : ''
                    }`}
                  >
                    <Checkbox
                      checked={item.completed}
                      onChange={() => handleTaskToggle(categoryKey, item.id)}
                    />
                    <span 
                      className={`text-body flex-1 transition-all duration-200 ${
                        item.completed 
                          ? 'text-text-secondary line-through' 
                          : 'text-text-primary'
                      }`}
                    >
                      {item.task}
                    </span>
                    {item.completed && (
                      <CheckCircle size={16} className="text-accent flex-shrink-0 mt-1" />
                    )}
                  </div>
                ))}
              </div>
            </Accordion>
          );
        })}
      </div>

      {/* CTA for Feedback Guide */}
      <Card className="bg-accent/10 border border-accent/20">
        <div className="text-center space-y-md">
          <h3 className="text-heading text-text-primary">Ready to gather user feedback?</h3>
          <p className="text-body text-text-secondary">
            Learn how to set up effective feedback loops to validate and improve your project
          </p>
          <Button 
            variant="accent" 
            onClick={onNavigateToFeedback}
            className="group"
          >
            <MessageSquare size={20} className="mr-2" />
            Setup Feedback System
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ProjectBreakdown;