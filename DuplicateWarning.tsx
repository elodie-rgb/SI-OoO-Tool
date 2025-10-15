import React from 'react';
import type { OooEntry } from '../types';

interface DuplicateWarningProps {
  duplicates: Map<string, OooEntry[]>;
}

const DuplicateWarning: React.FC<DuplicateWarningProps> = ({ duplicates }) => {
  if (duplicates.size === 0) {
    return null;
  }
  
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="w-full max-w-lg lg:max-w-7xl p-4 my-[-2rem] bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg shadow">
      <div className="flex">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.008a1 1 0 011 1v3.01a1 1 0 01-1 1H9a1 1 0 01-1-1V5z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-yellow-800">Duplicate Time Off Detected</h3>
          <div className="mt-2 text-sm text-yellow-700">
            <p>The following team members have overlapping time off entries. Please review for accuracy.</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              {Array.from(duplicates.entries()).map(([name, entries]) => (
                <li key={name}>
                  <span className="font-semibold">{name}</span> has conflicts with these entries:
                  <div className="flex flex-wrap gap-2 mt-1 ml-4">
                    {entries.map(entry => (
                       <span key={entry.id} className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-md text-xs">
                         {formatDate(entry.startDate)} - {formatDate(entry.endDate)}
                       </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DuplicateWarning;