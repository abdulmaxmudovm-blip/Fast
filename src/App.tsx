/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Settings as SettingsIcon, RotateCcw, Keyboard, Award, Info } from "lucide-react";
import { TypingArea } from "./components/TypingArea";
import { Results } from "./components/Results";
import { Settings } from "./components/Settings";
import { useTypingTest } from "./hooks/useTypingTest";
import { cn } from "./lib/utils";
import { motion, AnimatePresence } from "motion/react";

import { LearningMode } from "./components/LearningMode";

const STORAGE_KEY = "fastwrite_settings_v2";

export default function App() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {
      font: "font-sans",
      duration: 30,
      language: "uz",
      background: "#0a0a0a",
      isCustomBg: false,
      mode: "practice",
      fontColor: "text-slate-100"
    };
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const {
    words,
    userInput,
    timeLeft,
    isActive,
    isFinished,
    wpm,
    accuracy,
    history,
    handleInput,
    resetTest
  } = useTypingTest(settings.duration, settings.language as "uz" | "en" | "ru" | "es");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || (e.key === "Enter" && isSettingsOpen)) {
        if (isSettingsOpen) setIsSettingsOpen(false);
      }
      
      // Global restart shortcut (Tab or Enter)
      // Only if not typing in an input (like inside settings)
      if ((e.key === "Tab" || e.key === "Enter") && !isSettingsOpen) {
        const activeElement = document.activeElement;
        // Check if we are in a text input that ISN'T the typing capturing input
        // If it's a real user-visible input (like a search bar or color picker), don't reset
        const isRealInput = activeElement?.tagName === "INPUT" && 
                          !(activeElement as HTMLInputElement).classList.contains("opacity-0");
        
        if (!isRealInput) {
          e.preventDefault();
          resetTest();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSettingsOpen, resetTest]);

  const updateSettings = (newSettings: any) => {
    setSettings((prev: any) => ({ ...prev, ...newSettings }));
  };

  const backgroundStyle = settings.isCustomBg 
    ? { backgroundImage: `url(${settings.background})` }
    : {};

  const isDefaultBg = settings.background === "#0a0a0a" && !settings.isCustomBg;

  const handleModeSwitch = (mode: "practice" | "learning") => {
    updateSettings({ mode });
    setIsSettingsOpen(false);
  };

  return (
    <div 
      className={cn(
        "min-h-screen transition-all duration-700 flex flex-col text-slate-100 selection:bg-cyan-400 selection:text-slate-900 overflow-hidden relative",
        isDefaultBg ? "bg-radial-gradient" : "",
        settings.isCustomBg && "custom-bg"
      )}
      style={!isDefaultBg ? backgroundStyle : {}}
    >
      {/* Decorative Background Blurs */}
      {isDefaultBg && (
        <>
          <div className="blur-circle top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/20" />
          <div className="blur-circle bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20" />
        </>
      )}

      {/* Header */}
      <header className="w-full max-w-6xl mx-auto px-10 py-6 flex items-center justify-between z-10 font-sans">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2.5"
        >
          <div className="w-9 h-9 bg-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-400/20">
            <Keyboard className="text-slate-900" size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white uppercase italic leading-none">
              Fast Write<span className="text-cyan-400">.pro</span>
            </h1>
          </div>
        </motion.div>

        <div className="flex items-center gap-6">
          {settings.mode === "practice" && (
            <div className="hidden md:flex items-center gap-6 border-l border-white/10 pl-6">
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase font-bold text-slate-500">Speed</span>
                <span className="text-xl font-mono font-bold text-cyan-400 tabular-nums">
                  {wpm} <small className="text-[10px] text-slate-500 uppercase">WPM</small>
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase font-bold text-slate-500">Acc</span>
                <span className="text-xl font-mono font-bold text-emerald-400 tabular-nums">{accuracy}%</span>
              </div>
            </div>
          )}

          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 transition-all text-slate-400 hover:text-white group"
            title="Sozlamalar"
          >
            <SettingsIcon size={20} className="group-hover:rotate-90 transition-transform duration-500" />
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-24 z-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          {settings.mode === "learning" ? (
            <LearningMode 
              key="learning" 
              font={settings.font} 
              fontColor={settings.fontColor}
              onBack={() => updateSettings({ mode: "practice" })} 
            />
          ) : !isFinished ? (
            <motion.div
              key="typing"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="w-full max-w-5xl space-y-12"
            >
              <div className="flex flex-col items-center gap-10">
                {/* Mode/Duration selection displayed when NOT active */}
                {!isActive && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-1 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 flex space-x-1"
                  >
                    {[15, 30, 60, 120].map((d) => (
                      <button
                        key={d}
                        onClick={() => updateSettings({ duration: d })}
                        className={cn(
                          "px-6 py-2 rounded-xl text-sm font-medium transition-all",
                          settings.duration === d 
                            ? "bg-white/10 text-white shadow-sm" 
                            : "text-slate-400 hover:text-white"
                        )}
                      >
                        {d}s
                      </button>
                    ))}
                  </motion.div>
                )}

                <div className="w-full max-w-4xl">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="px-4 py-1 rounded-full bg-cyan-400/10 text-cyan-400 text-[10px] font-bold border border-cyan-400/20 uppercase tracking-widest">
                      {isActive ? "LIVE SESSION" : "TAYYOR"}
                    </span>
                    <span className="font-mono text-2xl text-slate-300 tabular-nums">
                      {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:
                      {(timeLeft % 60).toString().padStart(2, '0')}
                    </span>
                  </div>

                  <TypingArea
                    words={words}
                    userInput={userInput}
                    isActive={isActive}
                    onInput={handleInput}
                    font={settings.font}
                    fontColor={settings.fontColor}
                  />
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={resetTest}
                    className="p-4 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all text-slate-400 hover:text-white group"
                    title="Qayta yuklash"
                  >
                    <RotateCcw size={20} className="group-active:rotate-180 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <Results
              key="results"
              wpm={wpm}
              accuracy={accuracy}
              duration={settings.duration}
              history={history}
              onRestart={resetTest}
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="w-full max-w-6xl mx-auto px-12 py-8 flex flex-col md:flex-row items-center justify-between z-10 text-slate-400">
        <div className="flex items-center gap-8 mb-4 md:mb-0">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors cursor-default">
            <Info size={14} className="text-cyan-400" /> {settings.language.toUpperCase()} MODE
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors cursor-default">
            <Award size={14} className="text-yellow-400" /> Best: {localStorage.getItem('fastwrite_best') || 0} WPM
          </div>
        </div>
        <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-40">
          Fast Write Professional
        </p>
      </footer>

      <Settings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        updateSettings={updateSettings}
      />
    </div>
  );
}

