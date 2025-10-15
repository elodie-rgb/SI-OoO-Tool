import React, { useState, useEffect, useMemo } from 'react';
import { collection, query, onSnapshot, addDoc, deleteDoc, doc, orderBy } from 'firebase/firestore';
import { db } from './firebaseConfig';
import OooForm from './components/OooForm';
import OooList from './components/OooList';
import CalendarView from './components/CalendarView';
import DuplicateWarning from './components/DuplicateWarning';
import type { OooEntry, OooEntryData } from './types';

const googleColors = [
    'blue',
    'red',
    'yellow',
    'green',
    'purple',
    'pink',
];

const App: React.FC = () => {
  const [oooEntries, setOooEntries] = useState<OooEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const entriesCollection = collection(db, "ooo-entries");
    const q = query(entriesCollection, orderBy("startDate", "asc"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const entries: OooEntry[] = [];
      querySnapshot.forEach((doc) => {
        entries.push({ id: doc.id, ...doc.data() } as OooEntry);
      });
      setOooEntries(entries);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching OOO entries: ", error);
      setIsLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);


  const addOooEntry = async (entry: OooEntryData) => {
    try {
      await addDoc(collection(db, "ooo-entries"), entry);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };
  
  const deleteOooEntry = async (id: string) => {
    try {
      await deleteDoc(doc(db, "ooo-entries", id));
    } catch (e) {
      console.error("Error deleting document: ", e);
    }
  };

  const nameColorMap = useMemo(() => {
    const uniqueNames = [...new Set(oooEntries.map(entry => entry.name))].sort();
    const map = new Map<string, { borderColor: string; bgColor: string; textColor: string }>();
    uniqueNames.forEach((name, index) => {
        const colorName = googleColors[index % googleColors.length];
        map.set(name, {
            borderColor: `border-${colorName}-500`,
            bgColor: `bg-${colorName}-100`,
            textColor: `text-${colorName}-800`,
        });
    });
    return map;
  }, [oooEntries]);

  const duplicates = useMemo(() => {
    const duplicatesByName = new Map<string, OooEntry[]>();
    const entriesByName = new Map<string, OooEntry[]>();

    // Group entries by name
    for (const entry of oooEntries) {
        if (!entriesByName.has(entry.name)) {
            entriesByName.set(entry.name, []);
        }
        entriesByName.get(entry.name)!.push(entry);
    }

    // For each person, check for overlaps
    for (const [name, entries] of entriesByName.entries()) {
        if (entries.length < 2) continue;

        const overlappingEntries = new Set<OooEntry>();

        for (let i = 0; i < entries.length; i++) {
            for (let j = i + 1; j < entries.length; j++) {
                const entry1 = entries[i];
                const entry2 = entries[j];

                const start1 = new Date(entry1.startDate);
                const end1 = new Date(entry1.endDate);
                const start2 = new Date(entry2.startDate);
                const end2 = new Date(entry2.endDate);

                // Check for overlap: (StartA <= EndB) and (EndA >= StartB)
                if (start1 <= end2 && end1 >= start2) {
                    overlappingEntries.add(entry1);
                    overlappingEntries.add(entry2);
                }
            }
        }

        if (overlappingEntries.size > 0) {
            duplicatesByName.set(name, Array.from(overlappingEntries).sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()));
        }
    }

    return duplicatesByName;
  }, [oooEntries]);
  
  const duplicateEntryIds = useMemo(() => {
    const ids = new Set<string>();
    for (const entries of duplicates.values()) {
        for (const entry of entries) {
            ids.add(entry.id);
        }
    }
    return ids;
  }, [duplicates]);


  return (
    <div className="min-h-screen text-gray-800 font-sans p-4 sm:p-6 md:p-8">
      <main className="max-w-7xl mx-auto flex flex-col items-center space-y-12">
        <header className="text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-700">
            SI Team Out of Office Board
          </h1>
        </header>

        <OooForm onAddEntry={addOooEntry} />
        
        <DuplicateWarning duplicates={duplicates} />

        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-12">
            <section className="w-full flex flex-col items-center space-y-6 lg:col-span-1">
                <div className="w-full max-w-lg text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-700">Upcoming Time Off</h2>
                    <div className="mt-2 h-1 w-24 bg-gray-300 mx-auto rounded-full"></div>
                </div>
                <OooList entries={oooEntries} nameColorMap={nameColorMap} duplicateEntryIds={duplicateEntryIds} onDeleteEntry={deleteOooEntry} isLoading={isLoading} />
            </section>
            
            <section className="w-full flex flex-col items-center space-y-6 lg:col-span-2">
                <div className="w-full text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-700">Calendar View</h2>
                    <div className="mt-2 h-1 w-24 bg-gray-300 mx-auto rounded-full"></div>
                </div>
                {/* FIX: Pass 'deleteOooEntry' function to 'onDeleteEntry' prop. The name 'onDeleteEntry' was a typo. */}
                <CalendarView entries={oooEntries} nameColorMap={nameColorMap} duplicateEntryIds={duplicateEntryIds} onDeleteEntry={deleteOooEntry} />
            </section>
        </div>

      </main>
    </div>
  );
};

export default App;