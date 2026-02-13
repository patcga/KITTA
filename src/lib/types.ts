export type Mood = 'happy' | 'very-happy' | 'sad' | 'angry' | 'neutral' | 'worried' | 'scared';

export const moodOptions: { mood: Mood; emoji: string; label: string }[] = [
    { mood: 'very-happy', emoji: '😄', label: 'Very Happy' },
    { mood: 'happy', emoji: '😊', label: 'Happy' },
    { mood: 'neutral', emoji: '😐', label: 'Neutral' },
    { mood: 'sad', emoji: '😢', label: 'Sad' },
    { mood: 'angry', emoji: '😠', label: 'Angry' },
    { mood: 'worried', emoji: '😟', label: 'Worried' },
    { mood: 'scared', emoji: '😨', label: 'Scared' },
];

export interface DiaryEntry {
  id: string; // date string like '2024-07-26'
  date: string;
  mood: Mood;
  title: string;
  content: string;
  imageUrl?: string; // base64 data URL
  audioUrl?: string; // base64 data URL
}
