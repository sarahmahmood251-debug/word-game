import React, { useState } from "react";
import { 
  Plus, 
  Trash2, 
  Search, 
  BookOpen, 
  Volume2, 
  Download, 
  RefreshCw, 
  Database,
  Trash,
  HelpCircle,
  FileText
} from "lucide-react";
import { Flashcard } from "../types";
import { AVAILABLE_CATEGORIES } from "../data";

interface VocabManagerProps {
  vocabularyList: Flashcard[];
  onAddVocab: (newVocab: Omit<Flashcard, "id" | "correctCount" | "incorrectCount" | "mastered">) => void;
  onDeleteVocab: (id: string) => void;
  onClearAll: () => void;
  onRestoreDefaults: () => void;
  onDownloadHtml: () => void;
}

export default function VocabManager({
  vocabularyList,
  onAddVocab,
  onDeleteVocab,
  onClearAll,
  onRestoreDefaults,
  onDownloadHtml
}: VocabManagerProps) {
  // Form State
  const [word, setWord] = useState("");
  const [translation, setTranslation] = useState("");
  const [pronunciation, setPronunciation] = useState("");
  const [category, setCategory] = useState("คำศัพท์ทั่วไป (General)");
  const [example, setExample] = useState("");
  const [exampleTranslation, setExampleTranslation] = useState("");

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("ทั้งหมด");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim() || !translation.trim()) return;

    onAddVocab({
      word: word.trim(),
      translation: translation.trim(),
      pronunciation: pronunciation.trim() || undefined,
      category,
      example: example.trim() || undefined,
      exampleTranslation: exampleTranslation.trim() || undefined
    });

    // Reset Form
    setWord("");
    setTranslation("");
    setPronunciation("");
    setExample("");
    setExampleTranslation("");
  };

  const speakSpecificWord = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const filteredList = vocabularyList.filter((item) => {
    const matchesSearch = 
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = 
      selectedCategoryFilter === "ทั้งหมด" || 
      item.category === selectedCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
      
      {/* 1. Vocabulary Addition Form Column */}
      <div className="md:col-span-2 space-y-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-50 pb-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Plus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm md:text-base">เพิ่มคำใหม่ลงการ์ด</h3>
              <p className="text-xs text-slate-400">ระบบจะทำการจัดเก็บลงในระบบของคุณ</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                คำศัพท์ภาษาอังกฤษ *
              </label>
              <input 
                type="text" 
                required
                value={word}
                onChange={(e) => setWord(e.target.value)}
                placeholder="เช่น Create, Beautiful" 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                คำอ่าน / เครื่องหมายโฟเนติก (Phonetics)
              </label>
              <input 
                type="text" 
                value={pronunciation}
                onChange={(e) => setPronunciation(e.target.value)}
                placeholder="เช่น /kriˈeɪt/" 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                ความหมาย / คำแปลเป็นไทย *
              </label>
              <input 
                type="text" 
                required
                value={translation}
                onChange={(e) => setTranslation(e.target.value)}
                placeholder="เช่น สร้างสรรค์, แปลงรูป" 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                หมวดหมู่ประเภทการ์ด
              </label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-indigo-400 focus:outline-none transition-all"
              >
                {AVAILABLE_CATEGORIES.map((catOption) => (
                  <option key={catOption} value={catOption}>
                    {catOption}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                ประโยคตัวอย่างภาษาอังกฤษ
              </label>
              <textarea 
                rows={2}
                value={example}
                onChange={(e) => setExample(e.target.value)}
                placeholder="เช่น We want to create dynamic layout." 
                className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300 resize-none font-sans"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                คำแปลประโยคตัวอย่างภาษาไทย
              </label>
              <textarea 
                rows={2}
                value={exampleTranslation}
                onChange={(e) => setExampleTranslation(e.target.value)}
                placeholder="เช่น ฉันอยากสร้างสรรค์โครงร่างที่ตอบสนองทันที" 
                className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300 resize-none font-sans"
              />
            </div>

            <button 
              type="submit" 
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> BIND ค้นหา & บันทึกลงระบบ
            </button>
          </form>
        </div>

        {/* Export Single-File HTML Box */}
        <div className="bg-indigo-50/70 border border-indigo-150/40 p-4.5 rounded-3xl space-y-3">
          <span className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
            <Download className="w-4 h-4 text-indigo-500" />
            ส่งออกเป็น Single-File HTML พิเศษ
          </span>
          <p className="text-xs text-indigo-700/90 leading-relaxed font-normal">
            คุณสามารถบีบอัดคลังศัพท์ที่จดบันทึกไว้ในเบราว์เซอร์นี้ ไปโหลดเป็น <b>"ไฟล์ HTML เดี่ยวแบบออฟไลน์"</b> เพื่อเก็บไว้ดับเบิลคลิกเปิดบนเครื่องใดก็ได้ โดยแอนิเมชันและเสียง TTS จะยังคงอยู่ครบถ้วน!
          </p>
          <button 
            onClick={onDownloadHtml}
            className="w-full px-4 py-2.5 bg-white border border-indigo-200 hover:border-indigo-400 hover:bg-indigo-50 text-indigo-700 text-xs font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 active:scale-95"
          >
            <FileText className="w-3.5 h-3.5" />
            ดาวน์โหลดไฟล์ HTML หน้าเดียวออฟไลน์
          </button>
        </div>
      </div>

      {/* 2. Vocabulary Database View Column */}
      <div className="md:col-span-3 space-y-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[670px]">
          
          {/* Header section with database toolbuttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-50 pb-4 mb-4 gap-3 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Database className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-slate-800 text-sm md:text-base">คลังกระดานคำศัพท์</h3>
                <p className="text-xs text-slate-400">ระบุศัพท์เรียบเรียงและปรับแก้ไขได้</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={onRestoreDefaults}
                className="px-2.5 py-1.5 border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-medium rounded-lg transition-all flex items-center gap-1"
                title="โหลดคำศัพท์ตัวอย่างเริ่มต้น 5-8 ตัวกลบรายการเดิม"
              >
                <RefreshCw className="w-3 h-3 text-slate-400" />
                รีเซ็ตค่าเริ่มต้น
              </button>
              <button 
                onClick={onClearAll}
                className="px-2.5 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-medium rounded-lg transition-all flex items-center gap-1"
                title="ล้างคำพูดและกระดานคำศัพท์ทั้งหมดออกจากเบราว์เซอร์"
              >
                <Trash2 className="w-3 h-3 text-rose-400" />
                ลบทั้งหมด
              </button>
            </div>
          </div>

          {/* Search bar & Category filters */}
          <div className="space-y-3 mb-4 shrink-0">
            <div className="relative">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาข้อความ/คำศัพท์/คำแปล..." 
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <button
                onClick={() => setSelectedCategoryFilter("ทั้งหมด")}
                className={`px-3 py-1 text-[10px] font-semibold rounded-lg border transition-all shrink-0 ${
                  selectedCategoryFilter === "ทั้งหมด"
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-xs"
                    : "bg-white border-slate-100 text-slate-500 hover:text-slate-800 hover:border-slate-300"
                }`}
              >
                ทั้งหมด ({vocabularyList.length})
              </button>
              {AVAILABLE_CATEGORIES.map((catKey) => {
                const countOfThis = vocabularyList.filter((v) => v.category === catKey).length;
                return (
                  <button
                    key={catKey}
                    onClick={() => setSelectedCategoryFilter(catKey)}
                    className={`px-3 py-1 text-[10px] font-semibold rounded-lg border transition-all shrink-0 ${
                      selectedCategoryFilter === catKey
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : "bg-white border-slate-100 text-slate-500 hover:text-slate-800 hover:border-slate-300"
                    }`}
                  >
                    {catKey} ({countOfThis})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Table List */}
          <div className="flex-grow overflow-y-auto space-y-2 pr-1 text-left">
            {filteredList.length === 0 ? (
              <div className="h-48 border border-dashed border-slate-100/80 rounded-2xl flex flex-col items-center justify-center text-slate-400 gap-1.5 p-6 text-center">
                <span className="text-3xl">🏜️</span>
                <p className="text-xs font-semibold text-slate-500 mt-1">
                  {searchQuery || selectedCategoryFilter !== "ทั้งหมด" 
                    ? "ไม่พบศัพท์ที่ตรงกับการค้นหาปัจจุบัน" 
                    : "ยังไม่มีบัตรคำศัพท์อยู่ในระบบ"}
                </p>
                <p className="text-[10px] text-slate-400 max-w-xs">
                  กรอกฟอร์มด้านข้างเพื่อสร้างบิลเล็ตศัพท์ใหม่ หรือกดปุ่ม คืนค่าตัวอย่าง เพื่อเริ่มใช้ทันที
                </p>
              </div>
            ) : (
              filteredList.map((item) => (
                <div 
                  key={item.id}
                  className="p-3 bg-slate-50/70 border border-slate-100 rounded-2xl hover:border-indigo-150 hover:bg-indigo-50/10 transition-all flex justify-between items-center gap-3 group"
                >
                  <div className="flex-grow min-w-0 pr-1 text-left">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-slate-800 text-sm md:text-base break-all select-all">
                        {item.word}
                      </span>
                      {item.pronunciation && (
                        <span className="text-[10px] font-mono text-slate-400 bg-white/80 border border-slate-50 px-1.5 py-0.2 rounded-md">
                          {item.pronunciation}
                        </span>
                      )}
                      <span className="text-[9px] px-2 py-0.2 bg-slate-100 border border-slate-150 rounded text-slate-500 tracking-wider font-semibold font-mono whitespace-nowrap">
                        {(item.category || "General").split(" (")[0]}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 mt-1 font-medium flex items-center gap-2 flex-wrap">
                      <span className="text-indigo-600 font-semibold">👉 {item.translation}</span>
                      {item.example && (
                        <span className="text-[10px] text-slate-400 italic font-light max-w-xs truncate hidden sm:inline">
                          ({item.example})
                        </span>
                      )}
                      {item.mastered && (
                        <span className="text-[9px] text-amber-500 font-semibold bg-amber-50 px-1 py-0.2 rounded">⭐ จำได้แล้ว</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => speakSpecificWord(item.word)}
                      className="p-2 bg-white text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-150/60 rounded-xl transition-all focus:outline-none"
                      title="ฟังเสียงสะกดเสียงสูงต่ำ"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteVocab(item.id)}
                      className="p-2 bg-white text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-150/60 rounded-xl transition-all focus:outline-none"
                      title="ลบบัตรคำประหลาดและลบศัพท์นี้ถาวร"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="pt-2 text-[10px] text-slate-400 text-left shrink-0">
            * คลังคำศัพท์ทั้งหมดถูกจัดเก็บโดยเบราว์เซอร์ของคุณอย่างปลอดภัย ไม่มีส่วนการติดต่อเซิร์ฟเวอร์ภายนอก
          </div>

        </div>
      </div>

    </div>
  );
}
