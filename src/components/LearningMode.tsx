import React, { useState, useEffect, useRef } from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw, Keyboard, CheckCircle, ChevronRight, CornerDownLeft } from "lucide-react";
import { LEARNING_LEVELS } from "../constants";

interface LearningModeProps {
  onBack: () => void;
  font: string;
  fontColor: string;
  key?: string;
}

const KEYBOARD_LAYOUT = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"]
];

export function LearningMode({ onBack, font, fontColor }: LearningModeProps) {
  const [view, setView] = useState<"levels" | "typing">("levels");
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [targetText, setTargetText] = useState("");
  const [isFinished, setIsFinished] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const level = LEARNING_LEVELS[currentLevelIdx];

  const generateTargetText = () => {
    const chars = level.chars.split("");
    let text = "";
    const length = level.id === "all-alphabet" ? 40 : 25;
    
    for (let i = 0; i < length; i++) {
       text += chars[Math.floor(Math.random() * chars.length)];
       if (i % 5 === 4 && i < length - 1) text += " ";
    }
    setTargetText(text);
    setUserInput("");
    setIsFinished(false);
    setMistakes(0);
  };

  useEffect(() => {
    if (view === "typing") {
      generateTargetText();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [currentLevelIdx, view]);

  const handleInput = (val: string) => {
    if (isFinished) return;
    
    // Check for mistake
    if (val.length > userInput.length) {
      const lastChar = val[val.length - 1];
      if (lastChar !== targetText[val.length - 1]) {
        setMistakes(m => m + 1);
        return; // Don't update input on mistake
      }
    }
    
    setUserInput(val);
    
    if (val === targetText) {
      setIsFinished(true);
    }
  };

  const nextLevel = () => {
    if (currentLevelIdx < LEARNING_LEVELS.length - 1) {
      setCurrentLevelIdx(prev => prev + 1);
    } else {
       setView("levels");
    }
  };

  const nextTargetChar = targetText[userInput.length]?.toLowerCase();

  if (view === "levels") {
    return (
      <div className={cn("w-full max-w-5xl mx-auto space-y-12 py-12", font)}>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">O'rganish Markazi</h2>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.3em]">O'zingizga mos darajani tanlang</p>
          </div>
          <button 
            onClick={onBack}
            className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-slate-400 hover:text-white transition-all"
          >
            Orqaga
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEARNING_LEVELS.map((l, idx) => (
            <motion.button
              key={l.id}
              whileHover={{ scale: 1.02, translateY: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setCurrentLevelIdx(idx);
                setView("typing");
              }}
              className="p-8 frosted-glass rounded-[32px] border border-white/5 text-left group hover:border-cyan-400/50 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-cyan-400 group-hover:text-slate-900 transition-all">
                  <Keyboard size={24} />
                </div>
                <ChevronRight className="text-slate-700 group-hover:text-cyan-400 transition-all" />
              </div>
              <h3 className="text-xl font-black text-white italic uppercase tracking-tighter mb-2">{l.name}</h3>
              <p className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">Tugmalar: <span className="text-cyan-400">{l.chars}</span></p>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-400/20 w-0 group-hover:w-full transition-all duration-700" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full max-w-4xl mx-auto space-y-8 py-8", font)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setView("levels")}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:text-white transition-all"
          >
            <RotateCcw size={18} />
          </button>
          <div className="space-y-0.5">
            <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">DARAXT: {level.name}</h2>
            <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">Xatolar: <span className="text-red-400">{mistakes}</span></p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {LEARNING_LEVELS.map((_, idx) => (
            <div 
              key={idx}
              className={cn(
                "w-6 h-1 rounded-full transition-all duration-300",
                idx === currentLevelIdx ? "bg-cyan-400 w-10" : idx < currentLevelIdx ? "bg-cyan-400/40" : "bg-white/10"
              )}
            />
          ))}
        </div>
      </div>

      <div 
        className="relative p-12 frosted-glass rounded-[40px] text-center cursor-text min-h-[220px] flex flex-col items-center justify-center border border-white/10 group/typing shadow-xl bg-slate-900/20"
        onClick={() => inputRef.current?.focus()}
      >
        <input 
          ref={inputRef}
          type="text" 
          value={userInput}
          onChange={(e) => handleInput(e.target.value)}
          className="absolute inset-0 opacity-0 pointer-events-none"
          autoFocus
        />

        <div className="absolute top-6 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-cyan-400/10 border border-cyan-400/20 rounded-full text-[9px] font-bold text-cyan-400 tracking-[2px] uppercase">
          Typing Practice
        </div>

        <div className={cn("inline-flex flex-wrap items-center justify-center gap-x-1 gap-y-3 text-4xl leading-relaxed select-none p-6 border border-white/5 bg-white/5 rounded-2xl", font)}>
          {targetText.split("").map((char, idx) => {
            let color = "text-slate-600";
            if (idx < userInput.length) {
              color = userInput[idx] === char ? fontColor : "text-red-400";
            }
            const isCurrent = idx === userInput.length;

            return (
              <div 
                key={idx} 
                className={cn(
                  "relative w-[0.7em] h-[1.1em] flex items-center justify-center transition-all duration-200 border-b-2",
                  isCurrent ? "border-cyan-400" : "border-white/5"
                )}
              >
                <span className={cn("relative transition-all duration-100", color)}>
                  {isCurrent && (
                    <motion.div 
                      layoutId="caret-learn"
                      className="absolute left-1/2 -translate-x-1/2 bottom-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)] z-10"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    />
                  )}
                  {char === " " ? <span>&nbsp;</span> : char}
                </span>
              </div>
            );
          })}
        </div>

        <AnimatePresence>
          {isFinished && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-xl rounded-[48px] z-50 space-y-8"
            >
              <motion.div 
                initial={{ rotate: -10, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                className="w-24 h-24 bg-emerald-400 rounded-[32px] flex items-center justify-center shadow-2xl shadow-emerald-400/30 rotate-3"
              >
                <CheckCircle className="text-slate-900" size={48} />
              </motion.div>
              <div className="text-center space-y-2">
                <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter">BOSQICH YAKUNLANDI!</h3>
                <p className="text-slate-400 font-bold text-sm uppercase tracking-[0.3em]">XATOLAR SONI: <span className="text-cyan-400">{mistakes}</span></p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={generateTargetText}
                  className="px-8 py-4 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <RotateCcw size={20} /> QAYTA
                </button>
                <button 
                  onClick={nextLevel}
                  className="px-12 py-4 bg-cyan-400 text-slate-900 font-black rounded-2xl shadow-xl shadow-cyan-400/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  KEYINGI BOSQICH <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Virtual Keyboard Guide */}
      <div className="p-6 frosted-glass rounded-[32px] border border-white/5 space-y-6">
        <div className="flex items-center justify-between">
           <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Keyboard size={12} className="text-cyan-400" /> Virtual Key Map
          </h3>
          <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Aktiv Tugma</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          {KEYBOARD_LAYOUT.map((row, rIdx) => (
            <div key={rIdx} className={cn("flex gap-1.5", rIdx === 1 ? "ml-4" : rIdx === 2 ? "ml-8" : "")}>
              {row.map((key) => (
                <div 
                  key={key}
                  className={cn(
                    "w-10 h-10 md:w-11 md:h-11 rounded-lg flex items-center justify-center text-[10px] md:text-xs font-bold uppercase transition-all duration-200 border",
                    nextTargetChar === key 
                      ? "bg-cyan-400 text-slate-900 border-cyan-400 scale-105 shadow-lg shadow-cyan-400/20 z-10" 
                      : "bg-white/5 text-slate-500 border-white/5"
                  )}
                >
                  {key}
                </div>
              ))}
            </div>
          ))}
          <div className="flex gap-1.5 mt-1">
              <div 
                className={cn(
                  "h-10 md:h-11 w-48 rounded-lg flex items-center justify-center text-[10px] font-bold uppercase transition-all duration-200 border",
                  nextTargetChar === " " 
                    ? "bg-cyan-400 text-slate-900 border-cyan-400 scale-105 shadow-xl shadow-cyan-400/20 z-10" 
                    : "bg-white/5 text-slate-500 border-white/5"
                )}
              >
                Space
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
