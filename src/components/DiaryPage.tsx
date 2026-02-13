"use client";

import { useState, useEffect } from 'react';
import useLocalStorage from '@/hooks/useLocalStorage';
import { DiaryEntry } from '@/lib/types';
import { EntryList } from './EntryList';
import { EntryEditor } from './EntryEditor';
import { format } from 'date-fns';

interface DiaryPageProps {
  onLogout: () => void;
}

export default function DiaryPage({ onLogout }: DiaryPageProps) {
  const [entries, setEntries] = useLocalStorage<DiaryEntry[]>('kita-diary-entries', []);
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setSelectedEntryId(format(new Date(), 'yyyy-MM-dd'));
  }, []);

  const handleSaveEntry = (entryToSave: DiaryEntry) => {
    setEntries(prevEntries => {
      const entryExists = prevEntries.some(e => e.id === entryToSave.id);
      if (entryExists) {
        return prevEntries.map(e => e.id === entryToSave.id ? entryToSave : e);
      }
      return [...prevEntries, entryToSave];
    });
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(prevEntries => prevEntries.filter(e => e.id !== id));
    setSelectedEntryId(format(new Date(), 'yyyy-MM-dd')); // Go back to today's entry
  };
  
  const getEntryById = (id: string | null): DiaryEntry | null => {
    if (!id) return null;
    const existingEntry = entries.find(e => e.id === id);
    if (existingEntry) return existingEntry;
    
    // Create new entry if it doesn't exist for the selected ID (date)
    return {
      id: id,
      date: id,
      title: '',
      content: '',
      mood: 'neutral',
    };
  }

  if (!isClient) return null;

  return (
    <div className="grid md:grid-cols-[300px_1fr] lg:grid-cols-[350px_1fr]">
      <EntryList 
        entries={entries}
        selectedEntryId={selectedEntryId}
        onSelectEntry={setSelectedEntryId}
        onLogout={onLogout}
      />
      <EntryEditor
        entry={getEntryById(selectedEntryId)}
        onSave={handleSaveEntry}
        onDelete={handleDeleteEntry}
      />
    </div>
  );
}
