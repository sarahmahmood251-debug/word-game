import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Gamepad2, 
  Settings, 
  Activity, 
  Compass, 
  TrendingUp, 
  BookOpen, 
  Calendar,
  Layers,
  Heart,
  Github,
  HelpCircle,
  Award
} from "lucide-react";
import { Flashcard, SessionStats } from "./types";
import { DEFAULT_VOCABULARY, generateSingleFileHtml } from "./data";
import CardDeck from "./components/CardDeck";
import VocabManager from "./components/VocabManager";

export default function App() {
  // Tabs State
  const [activeTab, setActiveTab] = useState<"play" | "manage">("play");

  // Vocabulary Central State
  const [vocabularyList, setVocabularyList] = useState<Flashcard[]>([]);

  // Session Statistics State
  const [sessionStats, setSessionStats] = useState<SessionStats>({
    totalReviewed: 0,
    rememberedCount: 0,
    forgotCount: 0,
    streak: 0
  });

  // Custom Toast State
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "warn"; visible: boolean }>({
    message: "",
    type: "success",
    visible: false
  });

  // 1. Initial State Load
  useEffect(() => {
    // Local storage fetch
    const stored = localStorage.getItem("vocab_list_v1");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setVocabularyList(parsed);
        } else {
          setVocabularyList(DEFAULT_VOCABULARY);
        }
      } catch (err) {
        setVocabularyList(DEFAULT_VOCABULARY);
      }
    } else {
      setVocabularyList(DEFAULT_VOCABULARY);
    }

    // Get historical stats
    const statsReviewed = Number(localStorage.getItem("reviewed_count_v1") || "0");
    const statsStreak = Number(localStorage.getItem("streak_count_v1") || "0");
    setSessionStats((prev) => ({
      ...prev,
      totalReviewed: statsReviewed,
      streak: statsStreak
    }));
  }, []);

  // 2. State Syncs
  const saveList = (list: Flashcard[]) => {
    setVocabularyList(list);
    localStorage.setItem("vocab_list_v1", JSON.stringify(list));
  };

  const showNotification = (message: string, type: "success" | "info" | "warn" = "success") => {
    setToast({ message, type, visible: true });
    // Auto-hide toast after 3 seconds
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  };

  // Add Vocabulary Card
  const handleAddVocab = (newVocab: Omit<Flashcard, "id" | "correctCount" | "incorrectCount" | "mastered">) => {
    const freshWord: Flashcard = {
      ...newVocab,
      id: Date.now().toString(),
      correctCount: 0,
      incorrectCount: 0,
      mastered: false
    };
    const updated = [freshWord, ...vocabularyList];
    saveList(updated);
    showNotification(`เพิ่มคำศัพท์ "${freshWord.word}" ใหม่ลงในคลังเรียบร้อย!`, "success");
  };

  // Delete Vocabulary Card
  const handleDeleteVocab = (id: string) => {
    const updated = vocabularyList.filter((item) => item.id !== id);
    saveList(updated);
    showNotification("ลบคำศัพท์ออกเรียบร้อยแล้ว", "info");
  };

  // Clear Database State
  const handleClearAll = () => {
    if (window.confirm("คำเตือน! คุณต้องการลบคำศัพท์ทั้งหมดในคลังใช่ไหม? ข้อมูลคำศัพท์ที่เพิ่มใหม่จะหายไปทั้งหมดทันที")) {
      saveList([]);
      showNotification("ล้างคำศัพท์ทั้งหมดเรียบร้อยแล้ว", "warn");
    }
  };

  // Restore Default State
  const handleRestoreDefaults = () => {
    if (window.confirm("คุณต้องการโหลดคำศัพท์ตัวอย่างเริ่มต้นทับลงไปใช่ไหม? (หากเคยลบไป ระบบจะนำคำศัพท์หลักทั้ง 8 คำกลับมาเพิ่มให้)")) {
      // Avoid duplicate insertion
      const existingEn = new Set(vocabularyList.map((item) => item.word.toLowerCase()));
      const toAdd = DEFAULT_VOCABULARY.filter((item) => !existingEn.has(item.word.toLowerCase()));
      
      const updated = [...toAdd, ...vocabularyList];
      saveList(updated);
      showNotification("กู้คืนข้อมูลคำศัพท์เริ่มต้นเรียบร้อย!", "success");
    }
  };

  // Active Recall Stats Updater
  const handleStatsChange = (reviewed: boolean, correct: boolean) => {
    setSessionStats((prev) => {
      let nextStreak = prev.streak;
      if (correct) {
        nextStreak += 1;
        showNotification("ยอดเยี่ยม! จำได้ถูกต้อง 🌟", "success");
      } else {
        nextStreak = 0;
        showNotification("สู้ๆ ครั้งหน้าเอาใหม่นะ จำศัพท์เพิ่มอีกสักนิด! 🧠", "info");
      }

      const nextReviewed = prev.totalReviewed + (reviewed ? 1 : 0);
      const nextRemembered = prev.rememberedCount + (correct ? 1 : 0);
      const nextForgot = prev.forgotCount + (!correct ? 1 : 0);

      // Save count to localStorage
      localStorage.setItem("reviewed_count_v1", nextReviewed.toString());
      localStorage.setItem("streak_count_v1", nextStreak.toString());

      return {
        totalReviewed: nextReviewed,
        rememberedCount: nextRemembered,
        forgotCount: nextForgot,
        streak: nextStreak
      };
    });
  };

  // Mark word as Mastered
  const handleMarkMastered = (id: string, mastered: boolean) => {
    const updated = vocabularyList.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          mastered,
          correctCount: item.correctCount + (mastered ? 1 : 0),
          incorrectCount: item.incorrectCount + (!mastered ? 1 : 0)
        };
      }
      return item;
    });
    saveList(updated);
  };

  // Reset current scorecard active streak
  const handleResetSession = () => {
    setSessionStats((prev) => {
      const resetStats = {
        ...prev,
        streak: 0,
        totalReviewed: 0,
        rememberedCount: 0,
        forgotCount: 0
      };
      
      localStorage.setItem("reviewed_count_v1", "0");
      localStorage.setItem("streak_count_v1", "0");
      return resetStats;
    });
    showNotification("รีเซ็ตคะแนนและสถิติรอบการเล่นนี้แล้ว", "info");
  };

  // Download packaged Single HTML File
  const handleDownloadHtml = () => {
    const htmlString = generateSingleFileHtml(vocabularyList);
    const blob = new Blob([htmlString], { type: "text/html;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = "flashcard-app-th.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
    showNotification("เตรียมไฟล์ดาวน์โหลด Single HTML เรียบร้อย! เล่นได้ทุกที่แม้ออฟไลน์", "success");
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50/50 via-purple-50/40 to-pink-50/50 min-h-screen text-slate-800 font-sans flex flex-col antialiased">
      
      {/* 1. Primary App Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40 transition-all border-b border-indigo-100/30">
        <div className="max-w-4xl mx-auto px-4 py-3 sm:py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-100 animate-pulse">
              🎴
            </div>
            <div className="text-left">
              <h1 className="font-extrabold text-base sm:text-xl text-slate-900 tracking-tight leading-none">
                การ์ดคำศัพท์พลิกได้
              </h1>
              <span className="text-[10px] sm:text-xs text-indigo-500/90 font-semibold tracking-wider uppercase mt-1 block">
                Active Recall Web App
              </span>
            </div>
          </div>

          {/* Tab Navigation Controls */}
          <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200/50">
            <button
              onClick={() => setActiveTab("play")}
              className={`px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === "play"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50/60"
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>ฝึกจำศัพท์</span>
            </button>
            <button
              onClick={() => setActiveTab("manage")}
              className={`px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === "manage"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50/60"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>คลังศัพท์ ({vocabularyList.length})</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Top-level Multi-metric Info Panel */}
      <section className="bg-indigo-600/5 border-b border-indigo-100/20 py-4 shrink-0 transition-all">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white/95 px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div className="min-w-0 text-left">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">ในระบบทั้งหมด</span>
              <span className="text-base sm:text-lg font-extrabold text-slate-800">{vocabularyList.length} รายการ</span>
            </div>
          </div>

          <div className="bg-white/95 px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="min-w-0 text-left">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">จดจำเต็มร้อย</span>
              <span className="text-base sm:text-lg font-extrabold text-emerald-600">
                {vocabularyList.filter((v) => v.mastered).length} คำ
              </span>
            </div>
          </div>

          <div className="bg-white/95 px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
              <Activity className="w-4 h-4" />
            </div>
            <div className="min-w-0 text-left">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">ตอบทวนรอบนี้</span>
              <span className="text-base sm:text-lg font-extrabold text-slate-800">{sessionStats.totalReviewed} ครั้ง</span>
            </div>
          </div>

          <div className="bg-white/95 px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 shrink-0">
              <Flame className="w-4 h-4 animate-pulse" />
            </div>
            <div className="min-w-0 text-left">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">สถิติสะสมต่อเนื่อง</span>
              <span className="text-base sm:text-lg font-extrabold text-amber-600">{sessionStats.streak} ครั้งต่อเนื่อง</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content Wrapper */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-6 flex flex-col justify-center">
        
        {/* Play interactive area */}
        {activeTab === "play" && (
          vocabularyList.length === 0 ? (
            <div className="bg-white/80 p-8 rounded-3xl text-center shadow-lg border border-slate-100 space-y-4 max-w-md mx-auto my-12">
              <span className="text-5xl block animate-bounce">📭</span>
              <h3 className="font-bold text-xl text-slate-800">ไม่มีคำศัพท์ในระบบ</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                ดูเหมือนคลังคำศัพท์ในเว็บเบราว์เซอร์ของคุณจะว่างเปล่า กรุณาโหลดคำศัพท์ตัวอย่างเริ่มต้นเพื่อเริ่มทบทวนทันที
              </p>
              <button 
                onClick={handleRestoreDefaults}
                className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-indigo-100 active:scale-95"
              >
                🌟 ดึงคำศัพท์เริ่มต้น 8 คำแรก
              </button>
            </div>
          ) : (
            <CardDeck 
              vocabularyList={vocabularyList}
              onStatsChange={handleStatsChange}
              sessionStats={sessionStats}
              onResetSession={handleResetSession}
              onMarkMastered={handleMarkMastered}
            />
          )
        )}

        {/* Manage vocabulary database area */}
        {activeTab === "manage" && (
          <VocabManager 
            vocabularyList={vocabularyList}
            onAddVocab={handleAddVocab}
            onDeleteVocab={handleDeleteVocab}
            onClearAll={handleClearAll}
            onRestoreDefaults={handleRestoreDefaults}
            onDownloadHtml={handleDownloadHtml}
          />
        )}
      </main>

      {/* 4. Elegant Footer Info */}
      <footer className="bg-white/40 border-t border-slate-100 py-5 shrink-0 z-10 transition-all">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>⚙️ <b>LocalStorage Engine</b> เซฟข้อมูลถาวรในพอร์ตเครื่องคุณ</span>
          </div>
          <p>© 2026 การ์ดคำศัพท์พลิกได้ (Flashcard App) — สลับปรับคลังคำจำได้ง่ายขึ้น</p>
        </div>
      </footer>

      {/* 5. Custom Floating Toast Notification */}
      <div 
        className={`fixed bottom-6 right-6 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border transition-all duration-300 z-50 ${
          toast.visible 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-2 pointer-events-none"
        } ${
          toast.type === "success" 
            ? "bg-slate-900 text-white border-slate-800" 
            : toast.type === "warn"
            ? "bg-rose-900 text-rose-100 border-rose-850"
            : "bg-indigo-900 text-indigo-100 border-indigo-850"
        }`}
      >
        <span>
          {toast.type === "success" ? "✨" : toast.type === "warn" ? "⚠️" : "💡"}
        </span>
        <span className="text-xs font-semibold">{toast.message}</span>
      </div>

    </div>
  );
}
