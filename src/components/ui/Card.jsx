import React from 'react';

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const baseClasses = 'rounded-lg shadow-card transition-all duration-200';
  
  const variants = {
    default: 'bg-surface p-lg',
    hover: 'bg-surface p-lg hover:shadow-lg hover:-translate-y-1'
  };

  return (
    <div 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;