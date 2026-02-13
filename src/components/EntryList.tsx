"use client";

import { DiaryEntry } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { format, parseISO } from 'date-fns';
import { PlusCircle, LogOut } from 'lucide-react';
import Logo from "./icons/Logo";

interface EntryListProps {
  entries: DiaryEntry[];
  selectedEntryId: string | null;
  onSelectEntry: (id: string) => void;
  onLogout: () => void;
}

export function EntryList({ entries, selectedEntryId, onSelectEntry, onLogout }: EntryListProps) {
  const todayId = format(new Date(), 'yyyy-MM-dd');

  const handleNewEntry = () => {
    onSelectEntry(todayId);
  }

  return (
    <div className="flex flex-col h-screen bg-card border-r">
      <header className="p-4 border-b flex items-center justify-between">
         <div className="flex items-center gap-2">
           <Logo className="h-8 w-8 text-primary"/>
           <h1 className="text-xl font-headline font-bold">Kita Diary</h1>
         </div>
         <Button variant="ghost" size="icon" onClick={onLogout} aria-label="Log Out">
            <LogOut className="h-5 w-5"/>
         </Button>
      </header>
      <div className="p-4">
        <Button onClick={handleNewEntry} className="w-full">
          <PlusCircle className="mr-2 h-4 w-4" />
          Today's Entry
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 pt-0">
          <h2 className="text-sm font-semibold text-muted-foreground mb-2 px-2">Past Entries</h2>
          {entries.length === 0 ? (
            <p className="text-sm text-muted-foreground px-2">No entries yet.</p>
          ) : (
            <div className="flex flex-col gap-1">
              {[...entries]
                .sort((a, b) => b.id.localeCompare(a.id))
                .map((entry) => (
                <Button
                  key={entry.id}
                  variant={selectedEntryId === entry.id ? 'secondary' : 'ghost'}
                  className="justify-start w-full"
                  onClick={() => onSelectEntry(entry.id)}
                >
                  <div className="flex flex-col items-start">
                    <span className="font-semibold">{format(parseISO(entry.date), 'MMMM d, yyyy')}</span>
                    <span className="text-sm text-muted-foreground truncate max-w-[200px]">{entry.title || 'Untitled'}</span>
                  </div>
                </Button>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
