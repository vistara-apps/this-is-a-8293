import React from 'react';

const Input = ({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  required = false, 
  multiline = false,
  className = '',
  ...props 
}) => {
  const baseClasses = 'w-full px-md py-sm bg-bg border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200';

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className={`space-y-sm ${className}`}>
      {label && (
        <label className="block text-body font-medium text-text-primary">
          {label}
          {required && <span className="text-accent ml-1">*</span>}
        </label>
      )}
      {multiline ? (
        <textarea
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          required={required}
          rows={3}
          className={`${baseClasses} resize-vertical min-h-[80px]`}
          {...props}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          required={required}
          className={baseClasses}
          {...props}
        />
      )}
    </div>
  );
};

export default Input;