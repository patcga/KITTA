"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Logo from "@/components/icons/Logo";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Asterisk } from "lucide-react";

const CORRECT_PASSCODE = "6405";

export default function PasscodeScreen({ onAuthSuccess }: { onAuthSuccess: () => void }) {
  const [passcode, setPasscode] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const { toast } = useToast();

  const handleKeyPress = (key: string) => {
    if (passcode.length < 4) {
      setPasscode(passcode + key);
    }
  };

  const handleDelete = () => {
    setPasscode(passcode.slice(0, -1));
  };

  useEffect(() => {
    if (passcode.length === 4) {
      if (passcode === CORRECT_PASSCODE) {
        toast({ title: "Unlocked!", description: "Welcome to your diary." });
        onAuthSuccess();
      } else {
        toast({
          variant: "destructive",
          title: "Incorrect Passcode",
          description: "Please try again.",
        });
        setIsShaking(true);
        setTimeout(() => {
          setIsShaking(false);
          setPasscode("");
        }, 500);
      }
    }
  }, [passcode, onAuthSuccess, toast]);

  const keypad = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "", "0", "del"
  ];

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <Card className="w-full max-w-sm mx-auto shadow-2xl">
        <CardHeader className="items-center text-center">
          <Logo className="h-20 w-20 text-primary mb-4" />
          <CardTitle className="font-headline text-3xl">KITA LATIFA</CardTitle>
          <CardDescription>Enter your passcode to open your diary.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className={cn("flex gap-4", isShaking && "animate-shake")}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex h-10 w-10 items-center justify-center rounded-md border bg-input">
                {i < passcode.length && <Asterisk className="h-6 w-6 text-primary" />}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 w-full">
            {keypad.map((key) => (
              key === "del" ? (
                <Button key={key} variant="outline" size="lg" onClick={handleDelete} aria-label="Delete last digit">
                  Del
                </Button>
              ) : key === "" ? (
                <div key={key}></div>
              ) : (
                <Button key={key} variant="outline" size="lg" onClick={() => handleKeyPress(key)}>
                  {key}
                </Button>
              )
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
