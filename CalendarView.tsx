import React, { useState } from 'react';
import type { OooEntry } from '../types';

interface CalendarViewProps {
  entries: OooEntry[];
  nameColorMap: Map<string, { borderColor: string; bgColor: string; textColor: string; }>;
  duplicateEntryIds: Set<string>;
  onDeleteEntry: (id: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ entries, nameColorMap, duplicateEntryIds, onDeleteEntry }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [entryToDelete, setEntryToDelete] = useState<OooEntry | null>(null);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDeleteConfirm = () => {
    if (entryToDelete) {
      onDeleteEntry(entryToDelete.id);
      setEntryToDelete(null);
    }
  };
  
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  const renderHeader = () => {
    const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long' });
    return (
      <div className="flex items-center justify-between py-2 px-1">
        <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-gray-100 transition" aria-label="Previous month">
          <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-xl font-semibold text-gray-700">
          {dateFormat.format(currentDate)}
        </h2>
        <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-gray-100 transition" aria-label="Next month">
          <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center text-sm font-medium text-gray-500 py-2">
          {weekdays[i]}
        </div>
      );
    }
    return <div className="grid grid-cols-7">{days}</div>;
  };

  const renderCells = () => {
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const cells = [];
    
    // Blank cells for padding
    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(<div key={`empty-${i}`} className="border-t border-r border-gray-200"></div>);
    }

    // Day cells
    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(year, month, day);
      const isToday = new Date().toDateString() === cellDate.toDateString();

      const oooForThisDay = entries.filter(entry => {
        const startDate = new Date(entry.startDate);
        const endDate = new Date(entry.endDate);
        startDate.setHours(0,0,0,0);
        endDate.setHours(23,59,59,999);
        return cellDate >= startDate && cellDate <= endDate;
      });

      cells.push(
        <div key={day} className="relative border-t border-r border-gray-200 p-1.5 h-28 flex flex-col">
           <span className={`font-medium text-sm ${isToday ? 'bg-[#4285F4] text-white rounded-full h-7 w-7 flex items-center justify-center' : 'text-gray-700'}`}>
             {day}
           </span>
           <div className="flex-grow overflow-y-auto space-y-1 mt-1 text-xs">
             {oooForThisDay.map(entry => {
               const isDuplicate = duplicateEntryIds.has(entry.id);
               const colors = nameColorMap.get(entry.name) || { bgColor: 'bg-gray-100', textColor: 'text-gray-800', borderColor: 'border-gray-500' };
               return (
                 <button 
                    key={entry.id} 
                    onClick={() => setEntryToDelete(entry)}
                    className={`${colors.bgColor} ${colors.textColor} rounded px-1.5 py-0.5 font-medium truncate flex items-center w-full text-left hover:ring-2 hover:ring-offset-1 hover:ring-blue-400 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-400`} 
                    title={`Click to manage entry for ${entry.name}`}
                    aria-label={`Time off for ${entry.name}`}
                >
                   {isDuplicate && (
                     <svg className="h-3 w-3 mr-1 flex-shrink-0 text-yellow-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.008a1 1 0 011 1v3.01a1 1 0 01-1 1H9a1 1 0 01-1-1V5z" clipRule="evenodd" />
                    </svg>
                   )}
                   <span className="truncate">{entry.name}</span>
                 </button>
               );
             })}
           </div>
        </div>
      );
    }

    return <div className="grid grid-cols-7 grid-rows-auto bg-white border-l border-b border-gray-200">{cells}</div>;
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200 w-full">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      {entryToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
            <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md w-full" role="document">
                <h3 id="delete-modal-title" className="text-lg font-bold text-gray-900">Confirm Deletion</h3>
                <p className="my-4 text-gray-600">
                    Are you sure you want to delete this <strong className="text-gray-800">{entryToDelete.absenceType.toLowerCase()}</strong> for <strong className="text-gray-800">{entryToDelete.name}</strong>?
                </p>
                <div className="bg-gray-50 border border-gray-200 p-3 rounded-md text-center">
                    <span className="font-semibold text-gray-700">{formatDate(entryToDelete.startDate)}</span> to <span className="font-semibold text-gray-700">{formatDate(entryToDelete.endDate)}</span>
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                    <button onClick={() => setEntryToDelete(null)} className="px-4 py-2 bg-gray-100 text-gray-800 font-semibold rounded-md hover:bg-gray-200 transition">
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
    </div>
  );
};

export default CalendarView;