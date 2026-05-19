import React from "react";
import { X, Moon, Sun, Type, Clock, Image as ImageIcon, Check, Keyboard } from "lucide-react";
import { FONTS, TEST_DURATIONS, TEXT_COLORS } from "../constants";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  settings: {
    font: string;
    duration: number;
    language: "uz" | "en" | "ru" | "es";
    background: string;
    isCustomBg: boolean;
    mode: "practice" | "learning";
    fontColor: string;
  };
  updateSettings: (newSettings: any) => void;
}

const PRESET_BGS = [
  { name: "Default Dark", value: "#0a0a0a" },
  { name: "Slate", value: "#1e293b" },
  { name: "Zinc", value: "#18181b" },
  { name: "Ocean", value: "#0c4a6e" },
];

export function Settings({ isOpen, onClose, settings, updateSettings }: SettingsProps) {
  const handleBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateSettings({ background: reader.result as string, isCustomBg: true });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-slate-900/60 backdrop-blur-3xl border border-white/10 rounded-[40px] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-8 border-b border-white/5">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2 italic uppercase tracking-tighter">
                Sozlamalar
              </h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white flex items-center gap-2"
              >
                <span className="text-[10px] font-mono opacity-40 uppercase tracking-tighter">esc</span>
                <X size={24} />
              </button>
            </div>

            <div className="p-8 space-y-12 max-h-[70vh] overflow-y-auto custom-scrollbar">
              {/* Mode Selection */}
              <section className="space-y-5 text-center bg-white/5 p-6 rounded-3xl border border-white/5">
                 <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                  <Keyboard size={14} className="text-cyan-400" /> Rejimni tanlang
                </h3>
                <div className="flex gap-4 justify-center">
                   <button 
                     onClick={() => updateSettings({ mode: "practice" })}
                     className={cn(
                       "flex-1 px-6 py-4 rounded-2xl text-sm font-bold transition-all border",
                       settings.mode === "practice" ? "bg-cyan-400 text-slate-900 border-cyan-400" : "bg-white/5 text-slate-400 border-white/5"
                     )}
                   >
                     AMALIYOT (Practice)
                   </button>
                   <button 
                     onClick={() => updateSettings({ mode: "learning" })}
                     className={cn(
                       "flex-1 px-6 py-4 rounded-2xl text-sm font-bold transition-all border",
                       settings.mode === "learning" ? "bg-cyan-400 text-slate-900 border-cyan-400" : "bg-white/5 text-slate-400 border-white/5"
                     )}
                   >
                     O'RGANISH (Learning)
                   </button>
                </div>
              </section>

              {/* Language */}
              <section className="space-y-5">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Type size={14} className="text-cyan-400" /> Matn tili
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {["uz", "en", "ru", "es"].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => updateSettings({ language: lang })}
                      className={cn(
                        "px-4 py-3 rounded-2xl text-xs font-bold transition-all uppercase tracking-widest",
                        settings.language === lang 
                          ? "bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-400/20" 
                          : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/5"
                      )}
                    >
                      {lang === "uz" ? "O'zbekcha" : lang === "en" ? "English" : lang === "ru" ? "Русский" : "Español"}
                    </button>
                  ))}
                </div>
              </section>

              {/* Fonts */}
              <section className="space-y-5">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Type size={14} className="text-cyan-400" /> Shrift uslubi
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {FONTS.map((f) => (
                    <button
                      key={f.value}
                      onClick={() => updateSettings({ font: f.value })}
                      className={cn(
                        "px-6 py-5 rounded-2xl text-left text-sm transition-all border",
                        settings.font === f.value 
                          ? "border-cyan-400 bg-cyan-400/10 text-white" 
                          : "border-white/5 bg-white/5 text-slate-400 hover:border-white/20"
                      )}
                    >
                      <div className={cn(f.value, "font-medium text-lg mb-1")}>{f.name}</div>
                      <div className="text-[10px] opacity-40 uppercase tracking-widest">ABC abc 123</div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Duration */}
              <section className="space-y-5">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Clock size={14} className="text-cyan-400" /> Test davomiyligi
                </h3>
                <div className="flex gap-3">
                  {TEST_DURATIONS.map((d) => (
                    <button
                      key={d}
                      onClick={() => updateSettings({ duration: d })}
                      className={cn(
                        "px-6 py-3 rounded-2xl text-sm font-bold transition-all",
                        settings.duration === d 
                          ? "bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-400/20" 
                          : "bg-white/5 text-slate-400 hover:bg-white/10 border border-white/5"
                      )}
                    >
                      {d}s
                    </button>
                  ))}
                </div>
              </section>

              {/* Character Color */}
              <section className="space-y-5">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Moon size={14} className="text-cyan-400" /> Matn rangi
                </h3>
                <div className="flex flex-wrap gap-3">
                  {TEXT_COLORS.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => updateSettings({ fontColor: color.value })}
                      className={cn(
                        "w-12 h-12 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center shadow-lg",
                        settings.fontColor === color.value ? "border-white scale-110" : "border-transparent"
                      )}
                      style={{ backgroundColor: color.hex }}
                    >
                      {settings.fontColor === color.value && <Check size={20} className="text-slate-900" />}
                    </button>
                  ))}
                </div>
              </section>

              {/* Background */}
              <section className="space-y-5">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <ImageIcon size={14} className="text-cyan-400" /> Orqa fonni sozlash
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {PRESET_BGS.map((bg) => (
                    <button
                      key={bg.value}
                      onClick={() => updateSettings({ background: bg.value, isCustomBg: false })}
                      className={cn(
                        "aspect-video rounded-xl relative overflow-hidden group border-2 transition-all hover:scale-105",
                        settings.background === bg.value && !settings.isCustomBg
                          ? "border-cyan-400 scale-95"
                          : "border-transparent"
                      )}
                      style={{ backgroundColor: bg.value }}
                      title={bg.name}
                    >
                      {settings.background === bg.value && !settings.isCustomBg && (
                        <div className="absolute inset-0 flex items-center justify-center bg-cyan-400/20">
                          <Check size={20} className="text-cyan-400" />
                        </div>
                      )}
                    </button>
                  ))}
                  <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-white/10 hover:border-white/20 transition-all">
                    <input 
                      type="color" 
                      value={!settings.isCustomBg ? settings.background : "#000000"}
                      onChange={(e) => updateSettings({ background: e.target.value, isCustomBg: false })}
                      className="absolute inset-0 w-full h-full cursor-pointer opacity-0"
                    />
                    <div 
                      className="w-full h-full flex flex-col items-center justify-center gap-1 bg-white/5"
                      style={{ backgroundColor: !settings.isCustomBg && !PRESET_BGS.some(b => b.value === settings.background) ? settings.background : "transparent" }}
                    >
                      <div className="p-1 bg-white/10 rounded-md">
                        <Sun size={12} className="text-white" />
                      </div>
                      <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400">Dizayn</span>
                    </div>
                  </div>
                </div>
                <div className="pt-2">
                  <label className="flex flex-col items-center justify-center gap-3 w-full p-8 border-2 border-dashed border-white/10 rounded-[32px] cursor-pointer hover:border-cyan-400/50 hover:bg-white/5 transition-all group">
                    <input type="file" className="hidden" accept="image/*" onChange={handleBgUpload} />
                    <div className="p-4 bg-white/5 rounded-full group-hover:bg-cyan-400 group-hover:text-slate-900 transition-all">
                      <ImageIcon size={28} />
                    </div>
                    <span className="text-sm font-bold text-slate-400 group-hover:text-white">Kompyuterdan rasm yuklash</span>
                  </label>
                  {settings.isCustomBg && (
                    <div className="flex items-center justify-center gap-2 mt-4 text-xs font-bold text-cyan-400 uppercase tracking-widest">
                      <Check size={12} /> Maxsus fon o'rnatildi
                    </div>
                  )}
                </div>
              </section>
            </div>

            <div className="p-8 bg-white/5 flex justify-end">
              <button
                onClick={onClose}
                className="px-10 py-4 bg-cyan-400 text-slate-900 hover:bg-cyan-300 transition-all font-black rounded-2xl text-sm shadow-lg shadow-cyan-400/20 active:scale-95 flex items-center gap-3"
              >
                <span>TAYYOR</span>
                <kbd className="px-1.5 py-0.5 bg-slate-900/10 rounded text-[10px] font-mono opacity-50 uppercase tracking-tighter">enter</kbd>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
