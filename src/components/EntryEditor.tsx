"use client";

import { useState, useEffect, useRef } from "react";
import { DiaryEntry, moodOptions } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MoodSelector } from "./MoodSelector";
import { AudioRecorder } from "./AudioRecorder";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { ImagePlus, Trash2, Save } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

interface EntryEditorProps {
  entry: DiaryEntry | null;
  onSave: (entry: DiaryEntry) => void;
  onDelete: (id: string) => void;
}

export function EntryEditor({ entry, onSave, onDelete }: EntryEditorProps) {
  const [editedEntry, setEditedEntry] = useState<DiaryEntry | null>(entry);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    setEditedEntry(entry);
  }, [entry]);

  if (!editedEntry) {
    return <div className="p-8 text-center text-muted-foreground">Select an entry or create a new one to begin.</div>;
  }

  const handleFieldChange = (field: keyof DiaryEntry, value: any) => {
    setEditedEntry(prev => prev ? { ...prev, [field]: value } : null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        handleFieldChange('imageUrl', reader.result as string);
        toast({ title: "Image added!" });
      };
    }
  };

  const handleSave = () => {
    if (editedEntry.title.trim() === "" || editedEntry.content.trim() === "") {
        toast({ variant: 'destructive', title: "Can't save empty entry", description: "Please add a title and some content." });
        return;
    }
    onSave(editedEntry);
    toast({ title: "Entry Saved!", description: "Your memories are safe." });
  };

  const handleDelete = () => {
    onDelete(editedEntry.id);
    toast({ title: "Entry Deleted", variant: "destructive" });
  }

  return (
    <div className="p-4 md:p-8 h-screen overflow-y-auto">
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">{format(parseISO(editedEntry.date), "EEEE, MMMM d, yyyy")}</CardTitle>
          <CardDescription>How was your day? Record your thoughts, feelings, and memories.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-6">
          <Input
            placeholder="Title of the day"
            value={editedEntry.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            className="text-lg font-semibold"
          />
          <MoodSelector selectedMood={editedEntry.mood} onMoodChange={(mood) => handleFieldChange('mood', mood)} />

          <div className="relative flex-1 min-h-[300px] border rounded-md">
            <Textarea
              placeholder="Write about your day here..."
              value={editedEntry.content}
              onChange={(e) => handleFieldChange('content', e.target.value)}
              className="notebook-textarea h-full w-full bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-4"
            />
          </div>

          <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-muted-foreground">Attachments</h3>
              <div className="flex items-center gap-4">
                <Button variant="outline" onClick={() => imageInputRef.current?.click()}>
                    <ImagePlus className="mr-2 h-4 w-4"/>
                    {editedEntry.imageUrl ? "Change Image" : "Add Image"}
                </Button>
                <input type="file" ref={imageInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                <AudioRecorder audioUrl={editedEntry.audioUrl} onAudioChange={(url) => handleFieldChange('audioUrl', url)} />
              </div>
            {editedEntry.imageUrl && (
              <div className="relative group w-full max-w-sm">
                <Image src={editedEntry.imageUrl} alt="Diary entry image" width={400} height={300} className="rounded-md object-cover"/>
                <Button variant="destructive" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleFieldChange('imageUrl', undefined)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

        </CardContent>
        <CardFooter className="flex justify-end gap-2">
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your
                        diary entry.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" /> Save Entry
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
