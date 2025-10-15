import React, { useState } from 'react';
import type { OooEntry } from '../types';

interface OooListItemProps {
  entry: OooEntry;
  color: string;
  isDuplicate: boolean;
  onDelete: (id: string) => void;
}

const OooListItem: React.FC<OooListItemProps> = ({ entry, color, isDuplicate, onDelete }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  const handleDeleteConfirm = () => {
    onDelete(entry.id);
    setIsDeleteModalOpen(false);
  };

  return (
    <>
      <li className={`bg-white p-4 rounded-lg shadow-sm border-l-4 ${color} flex items-center space-x-4 transition transform hover:shadow-lg hover:-translate-y-1 relative group`}>
        <div className="flex-shrink-0 h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-xl font-bold text-gray-600">{entry.name.charAt(0).toUpperCase()}</span>
        </div>
        <div className="flex-grow">
          <p className="text-lg font-semibold text-gray-800">{entry.name}</p>
          <p className="text-sm text-gray-500 font-medium">{entry.absenceType}</p>
          <p className="text-sm text-gray-600 mt-1">
            {formatDate(entry.startDate)} - {formatDate(entry.endDate)}
          </p>
        </div>
        {isDuplicate && (
          <div className="ml-auto flex-shrink-0" title="This entry overlaps with another entry for this person.">
              <svg className="h-6 w-6 text-yellow-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.008a1 1 0 011 1v3.01a1 1 0 01-1 1H9a1 1 0 01-1-1V5z" clipRule="evenodd" />
              </svg>
          </div>
        )}
        <button
          onClick={() => setIsDeleteModalOpen(true)}
          className="absolute top-1/2 -translate-y-1/2 right-4 p-2 rounded-full bg-red-50 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 hover:bg-red-100"
          aria-label="Delete entry"
          title="Delete entry"
        >
          <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
        </button>
      </li>
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby={`delete-modal-title-${entry.id}`}>
            <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md w-full" role="document">
                <h3 id={`delete-modal-title-${entry.id}`} className="text-lg font-bold text-gray-900">Confirm Deletion</h3>
                <p className="my-4 text-gray-600">
                    Are you sure you want to delete this <strong className="text-gray-800">{entry.absenceType.toLowerCase()}</strong> for <strong className="text-gray-800">{entry.name}</strong>?
                </p>
                <div className="bg-gray-50 border border-gray-200 p-3 rounded-md text-center">
                    <span className="font-semibold text-gray-700">{formatDate(entry.startDate)}</span> to <span className="font-semibold text-gray-700">{formatDate(entry.endDate)}</span>
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                    <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 bg-gray-100 text-gray-800 font-semibold rounded-md hover:bg-gray-200 transition">
                        Cancel
                    </button>
                    <button 
                        onClick={handleDeleteConfirm} 
                        className="px-4 py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
      )}
    </>
  );
};

export default OooListItem;