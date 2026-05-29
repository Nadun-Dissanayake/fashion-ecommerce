import React from 'react';

const ResponsiveContainer = ({ children, className = '' }) => {
  return (
    <div className={`w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 3xl:px-24 max-w-[1920px] ${className}`}>
      {children}
    </div>
  );
};

export default ResponsiveContainer; 