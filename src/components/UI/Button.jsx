import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseClasses = 'px-6 py-3 rounded-2xl font-medium transition-all duration-300';
  const variants = {
    primary: 'bg-positivus-dark text-white hover:bg-positivus-green hover:text-positivus-dark border-2 border-positivus-dark',
    outline: 'border-2 border-positivus-dark text-positivus-dark hover:bg-positivus-dark hover:text-white',
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;