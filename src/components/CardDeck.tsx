import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Volume2, 
  RotateCw, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  Flame, 
  BookOpen, 
  RefreshCw,
  Award,
  HelpCircle
} from "lucide-react";
import { Flashcard, SessionStats } from "../types";

interface CardDeckProps {
  vocabularyList: Flashcard[];
  onStatsChange: (reviewed: boolean, correct: boolean) => void;
  sessionStats: SessionStats;
  onResetSession: () => void;
  onMarkMastered: (id: string, mastered: boolean) => void;
}

export default function CardDeck({
  vocabularyList,
  onStatsChange,
  sessionStats,
  onResetSession,
  onMarkMastered
}: CardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isRandomMode, setIsRandomMode] = useState(true);
  const [cardDirection, setCardDirection] = useState<"next" | "prev">("next");

  // Keep index in safety bounds
  useEffect(() => {
    if (vocabularyList.length > 0 && currentIndex >= vocabularyList.length) {
      setCurrentIndex(0);
    }
  }, [vocabularyList, currentIndex]);

  if (vocabularyList.length === 0) {
    return null;
  }

  const activeCard = vocabularyList[currentIndex] || vocabularyList[0];

  const handleNext = () => {
    setCardDirection("next");
    setIsFlipped(false);
    
    // Give 150ms for flip back animation, then change index
    setTimeout(() => {
      if (isRandomMode && vocabularyList.length > 1) {
        let nextIndex = currentIndex;
        while (nextIndex === currentIndex) {
          nextIndex = Math.floor(Math.random() * vocabularyList.length);
        }
        setCurrentIndex(nextIndex);
      } else {
        setCurrentIndex((prev) => (prev + 1) % vocabularyList.length);
      }
    }, 150);
  };

  const handlePrev = () => {
    setCardDirection("prev");
    setIsFlipped(false);
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + vocabularyList.length) % vocabularyList.length);
    }, 150);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid flipping the card
    speakWord(activeCard.word);
  };

  const speakWord = (text: string) => {
    if (!text) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.85; // Natural conversational pacing
    window.speechSynthesis.speak(utterance);
  };

  const handleConfidence = (remembered: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Increment reviewed count & trigger overall score
    onStatsChange(true, remembered);
    onMarkMastered(activeCard.id, remembered);

    // Dynamic toast representation / feedback inside Card
    setIsFlipped(false);
    
    setTimeout(() => {
      handleNext();
    }, 350);
  };

  const totalMastered = vocabularyList.filter((card) => card.mastered).length;
  const progressPercent = Math.min(
    100, 
    Math.round((totalMastered / vocabularyList.length) * 100)
  );

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      
      {/* Dynamic Progress Indicator */}
      <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-slate-100 shadow-sm space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500 font-medium flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
            ความเชี่ยวชาญคำศัพท์โดยรวม
          </span>
          <span className="text-indigo-600 font-bold">{totalMastered} / {vocabularyList.length} คำ ({progressPercent}%)</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Mode Toolbar */}
      <div className="flex items-center justify-between bg-white/60 backdrop-blur-sm px-4 py-3 rounded-2xl border border-slate-100/90 shadow-xs">
        <div className="flex items-center gap-2 text-sm text-slate-700">
          <span className="font-semibold text-slate-500 text-xs tracking-wider uppercase">โหมดสุ่มคำ:</span>
          <label className="inline-flex items-center cursor-pointer ml-1">
            <input 
              type="checkbox" 
              checked={isRandomMode} 
              onChange={() => setIsRandomMode(!isRandomMode)}
              className="sr-only peer" 
            />
            <div className="relative w-10 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
            <span className="ms-2.5 text-xs text-slate-600 font-semibold">
              {isRandomMode ? "เปิดสุ่มภาพศัพท์" : "เล่นแบบวนลูปทีละคำ"}
            </span>
          </label>
        </div>

        <button 
          onClick={onResetSession}
          className="text-xs text-slate-400 hover:text-indigo-600 flex items-center gap-1 transition-all focus:outline-none"
        >
          <RefreshCw className="w-3 h-3" />
          ล้างคะแนนรอบนี้
        </button>
      </div>

      {/* Interactive 3D Card Stage */}
      <div 
        id="card-game-deck-area"
        onClick={handleFlip}
        className="relative w-full h-[390px] perspective-1000 cursor-pointer group"
      >
        <div 
          className={`absolute w-full h-full transform-preserve-3d transition-transform duration-500 ease-out flex flex-col rounded-3xl ${
            isFlipped ? "rotate-y-180" : ""
          }`}
        >
          {/* FRONT SIDE (English) */}
          <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-white to-indigo-50/20 border border-slate-100 rounded-3xl p-6 shadow-lg shadow-indigo-100/60 hover:shadow-xl group-hover:border-indigo-100/80 transition-all flex flex-col justify-between">
            {/* Header elements */}
            <div className="flex justify-between items-center">
              <span className="px-3 py-1 bg-indigo-500/10 text-indigo-700 rounded-full text-xs font-semibold tracking-wider uppercase font-mono">
                {activeCard.category || "Vocabulary"}
              </span>
              <span className="text-xs font-mono text-slate-400 font-semibold bg-slate-50 border border-slate-100 px-2.5 py-0.5 rounded-lg">
                {currentIndex + 1} / {vocabularyList.length}
              </span>
            </div>

            {/* Core Word Display */}
            <div className="flex-grow flex flex-col justify-center items-center text-center space-y-4 py-6">
              <span className="text-[10px] text-indigo-400 uppercase tracking-widest font-bold">English Word</span>
              <h2 className="text-5xl font-extrabold text-slate-800 tracking-tight select-all leading-tight max-w-full break-words">
                {activeCard.word}
              </h2>
              
              <div className="flex items-center gap-2 mt-2">
                {activeCard.pronunciation && (
                  <span className="text-sm font-mono text-slate-400 bg-slate-100/60 border border-slate-100 px-2 py-0.5 rounded-md">
                    {activeCard.pronunciation}
                  </span>
                )}
                <button 
                  onClick={handleSpeak}
                  id="card-read-accent-btn"
                  className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100/80 transition-all flex items-center justify-center shadow-xs"
                  title="ฟังเสียงคำศัพท์ (TTS)"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom guide */}
            <div className="text-center py-2 flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>แตะการ์ดเพื่อพลิกดูคำแปล</span>
            </div>
          </div>

          {/* BACK SIDE (Thai Meaning & Confidence Rating) */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-slate-900 to-indigo-950 border border-indigo-500/30 rounded-3xl p-6 shadow-xl text-white flex flex-col justify-between">
            {/* Header info */}
            <div className="flex justify-between items-center">
              <span className="px-3 py-1 bg-white/10 text-emerald-300 rounded-full text-xs font-semibold tracking-wider font-mono">
                MEANING (คำแปล)
              </span>
              <span className={`text-xs px-2.5 py-0.5 rounded-lg border font-semibold font-mono ${
                activeCard.mastered 
                  ? "text-yellow-400 bg-yellow-400/10 border-yellow-400/20" 
                  : "text-indigo-300 bg-indigo-500/10 border-indigo-500/20"
              }`}>
                {activeCard.mastered ? "⭐ จำได้แล้ว" : "✏️ ทบทวนอยู่"}
              </span>
            </div>

            {/* Translation Content */}
            <div className="flex-grow flex flex-col justify-center items-center text-center space-y-4 py-4 overflow-y-auto no-scrollbar">
              <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-semibold flex items-center gap-1">
                <BookOpen className="w-3 h-3" /> ภาษาไทย
              </span>
              <h3 className="text-3xl font-bold text-emerald-300 leading-normal max-w-full break-words">
                {activeCard.translation}
              </h3>

              {activeCard.example && (
                <div className="w-full max-w-xs mt-3 flex flex-col bg-white/5 border border-white/10 p-3 rounded-xl gap-1">
                  <p className="text-xs text-indigo-200 font-light italic text-left leading-relaxed">
                    "{activeCard.example}"
                  </p>
                  {activeCard.exampleTranslation && (
                    <p className="text-[11px] text-slate-400 text-left pt-1 border-t border-white/5">
                      {activeCard.exampleTranslation}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Active Recall Buttons */}
            <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
              <p className="text-[10px] text-slate-400 text-center font-medium">คำศัพท์นี้ คุณพอจำได้หรือเปล่า?</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={(e) => handleConfidence(false, e)}
                  className="bg-rose-500/20 text-rose-300 hover:bg-rose-500/40 border border-rose-500/30 font-medium text-xs py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 active:scale-95"
                >
                  <AlertCircle className="w-3.5 h-3.5" /> ลืม / จำยาก
                </button>
                <button
                  onClick={(e) => handleConfidence(true, e)}
                  className="bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/40 border border-emerald-500/30 font-medium text-xs py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 active:scale-95"
                >
                  <CheckCircle className="w-3.5 h-3.5" /> จำได้สบาย
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Deck Navigation with slick responsive loops */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          className="flex-1 py-3 bg-white hover:bg-slate-50 border border-slate-100 text-slate-600 hover:text-indigo-600 font-semibold rounded-2xl text-xs flex items-center justify-center gap-1 shadow-sm transition-all active:scale-95"
        >
          <ChevronLeft className="w-4 h-4" />
          ย้อนกลับ
        </button>

        <button
          onClick={() => speakWord(activeCard.word)}
          className="w-12 h-12 bg-white rounded-2xl border border-slate-100 hover:bg-slate-100/50 flex items-center justify-center text-slate-500 hover:text-indigo-600 shadow-sm transition-all shrink-0 active:scale-95"
          title="ฟังเสียงสะกดสากล"
        >
          <Volume2 className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-1 shadow-md shadow-indigo-100 transition-all active:scale-95"
        >
          ถัดไป (Next)
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
