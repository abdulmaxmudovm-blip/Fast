import { useState, useEffect, useCallback, useRef } from "react";
import { UZ_WORDS, EN_WORDS, RU_WORDS, ES_WORDS } from "../constants";

export interface CharState {
  char: string;
  state: "idle" | "correct" | "incorrect";
}

export function useTypingTest(duration: number, language: "uz" | "en" | "ru" | "es") {
  const [words, setWords] = useState<string[]>([]);
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [history, setHistory] = useState<{ time: number; wpm: number }[]>([]);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const totalCharsRef = useRef(0);
  const correctCharsRef = useRef(0);

  const generateWords = useCallback(() => {
    let list = EN_WORDS;
    if (language === "uz") list = UZ_WORDS;
    else if (language === "ru") list = RU_WORDS;
    else if (language === "es") list = ES_WORDS;
    
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    // Generate enough words for the duration
    const repeated = Array.from({ length: 5 }, () => shuffled).flat();
    setWords(repeated);
  }, [language]);

  useEffect(() => {
    generateWords();
  }, [generateWords]);

  useEffect(() => {
    setTimeLeft(duration);
    setIsActive(false);
    setIsFinished(false);
    setUserInput("");
    setWpm(0);
    setAccuracy(0);
    setHistory([]);
    totalCharsRef.current = 0;
    correctCharsRef.current = 0;
  }, [duration, language]);

  const startTest = useCallback(() => {
    setIsActive(true);
    setIsFinished(false);
  }, []);

  const resetTest = useCallback(() => {
    setIsActive(false);
    setIsFinished(false);
    setTimeLeft(duration);
    setUserInput("");
    setWpm(0);
    setAccuracy(0);
    setHistory([]);
    totalCharsRef.current = 0;
    correctCharsRef.current = 0;
    generateWords();
    if (timerRef.current) clearInterval(timerRef.current);
  }, [duration, generateWords]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            setIsFinished(true);
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          
          // Calculate WPM on the fly for the chart
          const timeElapsed = duration - (prev - 1);
          const currentWpm = Math.round((correctCharsRef.current / 5) / (timeElapsed / 60));
          setHistory((h) => [...h, { time: timeElapsed, wpm: currentWpm || 0 }]);
          
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, duration]);

  const handleInput = (value: string) => {
    if (isFinished) return;
    if (!isActive) startTest();

    const lastChar = value[value.length - 1];
    const targetChar = words.join(" ")[value.length - 1];

    if (value.length > userInput.length) {
      totalCharsRef.current += 1;
      if (lastChar === targetChar) {
        correctCharsRef.current += 1;
      }
    }

    setUserInput(value);
    
    // Calculate current Wpm
    const timeElapsed = duration - timeLeft;
    if (timeElapsed > 0) {
      const currentWpm = Math.round((correctCharsRef.current / 5) / (timeElapsed / 60));
      setWpm(currentWpm);
    }
    
    // Calculate Accuracy
    if (totalCharsRef.current > 0) {
      setAccuracy(Math.round((correctCharsRef.current / totalCharsRef.current) * 100));
    }
  };

  return {
    words,
    userInput,
    timeLeft,
    isActive,
    isFinished,
    wpm,
    accuracy,
    history,
    handleInput,
    resetTest,
  };
}
