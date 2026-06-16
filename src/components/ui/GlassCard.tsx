import React from 'react';

interface GlassCardProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({ id, className = '', children }) => {
  return (
    <div
      id={id}
      className={`glass-card ${className}`}
    >
      {children}
    </div>
  );
};
