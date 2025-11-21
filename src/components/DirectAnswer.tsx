import React from 'react';

interface DirectAnswerProps {
  title: string;
  answer: string;
  citation?: string;
}

export const DirectAnswer: React.FC<DirectAnswerProps> = ({ title, answer, citation }) => {
  return (
    <div className="bg-slate-50 border-l-4 border-primary p-6 my-8 rounded-r-lg shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
        <span className="bg-primary/10 text-primary p-1 rounded">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
        </span>
        Direct Answer: {title}
      </h3>
      <p className="text-slate-700 text-lg leading-relaxed font-medium">
        {answer}
      </p>
      {citation && (
        <p className="text-slate-500 text-sm mt-3 italic">
          Source: {citation}
        </p>
      )}
    </div>
  );
};
