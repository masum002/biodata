
import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-10 text-center md:text-left">
      <h2 className="text-3xl font-bold text-slate-800 tracking-tight">{title}</h2>
      <div className="h-1 w-16 bg-blue-600 mt-2 rounded-full mx-auto md:mx-0"></div>
      {subtitle && <p className="mt-4 text-slate-600 max-w-2xl">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
