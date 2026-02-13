"use client";

import { Mood, moodOptions } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface MoodSelectorProps {
  selectedMood: Mood;
  onMoodChange: (mood: Mood) => void;
}

export function MoodSelector({ selectedMood, onMoodChange }: MoodSelectorProps) {
  return (
    <TooltipProvider>
      <div className="flex items-center gap-2 flex-wrap">
        <p className="text-sm font-medium text-muted-foreground mr-2">My Mood:</p>
        {moodOptions.map(({ mood, emoji, label }) => (
          <Tooltip key={mood}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "text-2xl rounded-full transition-transform duration-200 hover:scale-125",
                  selectedMood === mood ? "bg-primary/20 scale-125" : ""
                )}
                onClick={() => onMoodChange(mood)}
                aria-label={`Select mood: ${label}`}
              >
                {emoji}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
