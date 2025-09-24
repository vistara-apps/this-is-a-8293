import React from 'react';
import { ChevronDown } from 'lucide-react';

const Accordion = ({ 
  title, 
  subtitle, 
  description, 
  children, 
  isExpanded, 
  onToggle,
  className = '' 
}) => {
  return (
    <div className={`bg-surface rounded-lg overflow-hidden transition-all duration-200 ${className}`}>
      <button
        onClick={onToggle}
        className="w-full px-lg py-md text-left hover:bg-bg/50 transition-colors duration-200 focus:outline-none focus:bg-bg/50"
      >
        <div className="flex items-center justify-between">
          <div className="space-y-xs">
            <h3 className="text-heading text-text-primary">{title}</h3>
            {subtitle && (
              <p className="text-sm text-text-secondary">{subtitle}</p>
            )}
            {description && (
              <p className="text-body text-text-secondary">{description}</p>
            )}
          </div>
          <ChevronDown 
            size={20} 
            className={`text-text-secondary transition-transform duration-200 flex-shrink-0 ml-md ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>
      
      <div className={`transition-all duration-300 overflow-hidden ${
        isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-lg pb-md border-t border-bg">
          <div className="pt-md">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;