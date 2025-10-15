import React from 'react';
import type { OooEntry } from '../types';
import OooListItem from './OooListItem';

interface OooListProps {
  entries: OooEntry[];
  nameColorMap: Map<string, { borderColor: string }>;
  duplicateEntryIds: Set<string>;
  onDeleteEntry: (id: string) => void;
  isLoading?: boolean;
}

const OooList: React.FC<OooListProps> = ({ entries, nameColorMap, duplicateEntryIds, onDeleteEntry, isLoading }) => {
  const sortedEntries = [...entries].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  
  if (isLoading) {
    return (
      <div className="text-center py-10 px-6 bg-white rounded-xl shadow-md border border-gray-200 w-full max-w-lg">
        <h3 className="text-sm font-medium text-gray-900">Loading entries...</h3>
        <p className="mt-1 text-sm text-gray-500">Connecting to the database.</p>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-white rounded-xl shadow-md border border-gray-200 w-full max-w-lg">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No upcoming time off</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by adding a new entry above.</p>
      </div>
    );
  }
  
  return (
    <ul className="space-y-4 w-full max-w-lg">
      {sortedEntries.map((entry) => (
        <OooListItem 
            key={entry.id} 
            entry={entry} 
            color={nameColorMap.get(entry.name)?.borderColor || 'border-gray-500'} 
            isDuplicate={duplicateEntryIds.has(entry.id)}
            onDelete={onDeleteEntry}
        />
      ))}
    </ul>
  );
};

export default OooList;