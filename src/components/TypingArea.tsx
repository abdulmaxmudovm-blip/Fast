import React, { useEffect, useRef } from "react";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

interface TypingAreaProps {
  words: string[];
  userInput: string;
  isActive: boolean;
  onInput: (value: string) => void;
  font: string;
  fontColor: string;
}

export function TypingArea({ words, userInput, isActive, onInput, font, fontColor }: TypingAreaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeWordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Silliq aylantirish: faol so'z doimo ko'rinib tursin
  useEffect(() => {
    if (activeWordRef.current && containerRef.current) {
      const container = containerRef.current;
      const word = activeWordRef.current;
      
      const wordTop = word.offsetTop;
      const containerHeight = container.offsetHeight;
      
      // Agar so'z konteynerning 2-qatoridan pastga tushsa, aylantiramiz
      if (wordTop > containerHeight / 2) {
        container.scrollTo({
          top: wordTop - containerHeight / 2 + 20,
          behavior: 'smooth'
        });
      }
    }
  }, [userInput]);

  const handleClick = () => {
    inputRef.current?.focus();
  };

  // Foydalanuvchi qaysi so'zda ekanligini topamiz
  const typedParts = userInput.split(" ");
  const currentWordIdx = typedParts.length - 1;
  const currentCharInWordIdx = typedParts[currentWordIdx].length;

  return (
    <div 
      ref={containerRef}
      className={cn(
        "relative w-full max-w-4xl mx-auto cursor-text select-none p-10 h-64 overflow-hidden frosted-glass rounded-[40px] transition-all",
        font
      )}
      onClick={handleClick}
    >
      <input
        ref={inputRef}
        type="text"
        value={userInput}
        onChange={(e) => onInput(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-default pointer-events-none"
        autoFocus
      />

      <div className={cn("flex flex-wrap gap-x-[0.6em] gap-y-6 text-3xl leading-tight tracking-wide", font)}>
        {words.map((word, wIdx) => {
          const isCurrentWord = wIdx === currentWordIdx;
          const isTyped = wIdx < currentWordIdx;
          
          return (
            <div 
              key={wIdx} 
              ref={isCurrentWord ? activeWordRef : null}
              className="relative flex"
            >
              {word.split("").map((char, cIdx) => {
                // Umumiy indeksni hisoblaymiz (so'zlar orasidagi bo'shliqlarni hisobga olib)
                let globalIdx = 0;
                for(let i=0; i<wIdx; i++) globalIdx += words[i].length + 1;
                globalIdx += cIdx;

                let state: "idle" | "correct" | "incorrect" = "idle";
                if (globalIdx < userInput.length) {
                  state = userInput[globalIdx] === char ? "correct" : "incorrect";
                }

                const isCurrentChar = globalIdx === userInput.length;

                return (
                  <span
                    key={cIdx}
                    className={cn(
                      "relative transition-all duration-100",
                      state === "idle" && "text-slate-500",
                      state === "correct" && fontColor,
                      state === "incorrect" && "text-red-400 font-bold"
                    )}
                  >
                    {isCurrentChar && (
                      <motion.div
                        layoutId="caret"
                        className="absolute -left-[2px] top-1/2 -translate-y-1/2 w-[3px] h-[1.2em] bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
                      />
                    )}
                    {char}
                  </span>
                );
              })}
              
              {/* Har bir so'zdan keyingi bo'shliq (space) uchun kursor */}
              {userInput.length === (function() {
                let len = 0;
                for(let i=0; i<=wIdx; i++) len += words[i].length + 1;
                return len - 1;
              })() && (
                <motion.div
                  layoutId="caret"
                  className="absolute -right-[0.3em] top-1/2 -translate-y-1/2 w-[3px] h-[1.2em] bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
                />
              )}
            </div>
          );
        })}
      </div>

      {!isActive && userInput.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-[4px] rounded-[40px] pointer-events-none z-20">
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-white font-bold tracking-tight text-xl bg-cyan-500/20 px-6 py-3 rounded-2xl border border-cyan-400/30"
          >
            Yozishni boshlang...
          </motion.p>
        </div>
      )}
    </div>
  );
}
