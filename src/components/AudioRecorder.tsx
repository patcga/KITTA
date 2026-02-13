"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, StopCircle, Play, Trash2, AudioLines } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AudioRecorderProps {
  audioUrl?: string;
  onAudioChange: (url?: string) => void;
}

export function AudioRecorder({ audioUrl, onAudioChange }: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (audioRef.current && audioUrl) {
      audioRef.current.src = audioUrl;
    }
  }, [audioUrl]);

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          onAudioChange(reader.result as string);
        };
        audioChunksRef.current = [];
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
      toast({ title: 'Recording started...' });
    } catch (err) {
      console.error('Error starting recording:', err);
      toast({ variant: 'destructive', title: 'Could not start recording', description: 'Please ensure you have a microphone and have granted permission.' });
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      toast({ title: 'Recording stopped.', description: 'Your recording has been saved.' });
    }
  };

  const handleDeleteAudio = () => {
    onAudioChange(undefined);
    if (audioRef.current) {
      audioRef.current.src = '';
    }
    toast({ title: 'Recording deleted.' });
  };
  
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  return (
    <div className="flex items-center gap-4">
      {!audioUrl && (
        <Button onClick={isRecording ? handleStopRecording : handleStartRecording} variant={isRecording ? 'destructive' : 'outline'} size="icon">
          {isRecording ? <StopCircle className="animate-pulse" /> : <Mic />}
          <span className="sr-only">{isRecording ? 'Stop recording' : 'Start recording'}</span>
        </Button>
      )}
      {isRecording && <AudioLines className="text-accent animate-pulse" />}
      {audioUrl && (
        <>
          <audio 
            ref={audioRef} 
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            src={audioUrl} 
            className="hidden" 
          />
          <Button onClick={togglePlay} variant="outline" size="icon">
            {isPlaying ? <StopCircle /> : <Play />}
            <span className="sr-only">{isPlaying ? 'Pause audio' : 'Play audio'}</span>
          </Button>
          <Button onClick={handleDeleteAudio} variant="destructive" size="icon">
            <Trash2 />
            <span className="sr-only">Delete audio</span>
          </Button>
        </>
      )}
    </div>
  );
}
