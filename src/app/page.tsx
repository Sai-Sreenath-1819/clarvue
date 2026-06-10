"use client";

import { useState, useEffect } from "react";
import LandingPage from "@/components/LandingPage";
import InputFlow from "@/components/InputFlow";
import AiSettingsModal, { AiSettings } from "@/components/AiSettingsModal";

const defaultSettings: AiSettings = {
  provider: "google",
  model: "gemma-4-31b-it",
  customApiKey: ""
};

export default function Home() {
  const [view, setView] = useState<"landing" | "input">("landing");
  const [settings, setSettings] = useState<AiSettings>(defaultSettings);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("clarvue_ai_settings");
      if (stored) {
        setSettings(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load AI settings from localStorage:", e);
    }
  }, []);

  const handleSaveSettings = (newSettings: AiSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem("clarvue_ai_settings", JSON.stringify(newSettings));
    } catch (e) {
      console.error("Failed to save AI settings to localStorage:", e);
    }
  };

  return (
    <main className="min-h-screen">
      {view === "landing" ? (
        <LandingPage 
          onStart={() => setView("input")} 
          onOpenSettings={() => setIsSettingsOpen(true)}
          currentSettings={settings}
        />
      ) : (
        <InputFlow 
          onBackToLanding={() => setView("landing")} 
          onOpenSettings={() => setIsSettingsOpen(true)}
          onSaveSettings={handleSaveSettings}
          currentSettings={settings}
        />
      )}

      <AiSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveSettings}
        currentSettings={settings}
      />
    </main>
  );
}
