import React, { useState } from 'react';
import type { OooEntryData } from '../types';

interface OooFormProps {
  onAddEntry: (entry: OooEntryData) => void;
}

const teamMembers = [
  "Elodie O'Farrell",
  "John Conlon",
  "Kiara-Jane Crawford",
  "Ciara Hanrahan",
  "Laura Sparrow",
  "Conor McCarthy"
];

const absenceTypes = [
  "Vacation",
  "Time-off in Lieu",
  "Study Leave",
  "Maternity Leave",
  "Parental Leave",
  "Other"
];

const OooForm: React.FC<OooFormProps> = ({ onAddEntry }) => {
  const [name, setName] = useState('');
  const [absenceType, setAbsenceType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !absenceType || !startDate || !endDate) {
      setError('All fields are required.');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
        setError('Start date cannot be after end date.');
        return;
    }

    const newEntry: OooEntryData = {
      name,
      absenceType,
      startDate,
      endDate,
    };

    onAddEntry(newEntry);

    // Reset form
    setName('');
    setAbsenceType('');
    setStartDate('');
    setEndDate('');
    setError('');
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 w-full max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
          <select
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition bg-white"
          >
            <option value="" disabled>Select a name</option>
            {teamMembers.map((memberName) => (
              <option key={memberName} value={memberName}>
                {memberName}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
            <label htmlFor="absence-type" className="block text-sm font-medium text-gray-700">Type of Absence</label>
            <select
                id="absence-type"
                value={absenceType}
                onChange={(e) => setAbsenceType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition bg-white"
            >
                <option value="" disabled>Select a type</option>
                {absenceTypes.map((type) => (
                    <option key={type} value={type}>
                        {type}
                    </option>
                ))}
            </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
            <label htmlFor="start-date" className="block text-sm font-medium text-gray-700">Start Date</label>
            <input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
            />
            </div>
            <div className="space-y-2">
            <label htmlFor="end-date" className="block text-sm font-medium text-gray-700">End Date</label>
            <input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
            />
            </div>
        </div>
        
        {error && <p className="text-sm text-red-600">{error}</p>}
        
        <button
          type="submit"
          className="w-full bg-[#4285F4] text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300 ease-in-out transform hover:scale-105"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default OooForm;