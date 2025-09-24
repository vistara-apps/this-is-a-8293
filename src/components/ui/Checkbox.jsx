import React from 'react';
import { Check } from 'lucide-react';

const Checkbox = ({ checked = false, onChange, className = '', ...props }) => {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex items-center justify-center w-5 h-5 rounded border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg ${
        checked 
          ? 'bg-accent border-accent text-bg' 
          : 'border-surface hover:border-primary bg-bg'
      } ${className}`}
      {...props}
    >
      {checked && <Check size={14} className="stroke-2" />}
    </button>
  );
};

export default Checkbox;