"use client";

import { useState, useEffect } from "react";
import PasscodeScreen from "@/components/PasscodeScreen";
import DiaryPage from "@/components/DiaryPage";
import Logo from "@/components/icons/Logo";
import { cn } from "@/lib/utils";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  useEffect(() => {
    setIsClient(true);
    try {
      if (sessionStorage.getItem("kita-diary-authenticated") === "true") {
        setIsAuthenticated(true);
      }
    } catch (e) {
      console.error("Could not access sessionStorage:", e);
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  const handleAuthSuccess = () => {
    try {
      sessionStorage.setItem("kita-diary-authenticated", "true");
    } catch (e) {
      console.error("Could not access sessionStorage:", e);
    }
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem("kita-diary-authenticated");
    } catch (e) {
      console.error("Could not access sessionStorage:", e);
    }
    setIsAuthenticated(false);
  };

  if (!isClient || isAuthenticating) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background">
        <Logo className={cn("h-24 w-24 text-primary transition-all duration-1000", isAuthenticating ? 'animate-pulse' : '')} />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {isAuthenticated ? (
        <DiaryPage onLogout={handleLogout} />
      ) : (
        <PasscodeScreen onAuthSuccess={handleAuthSuccess} />
      )}
    </main>
  );
}
