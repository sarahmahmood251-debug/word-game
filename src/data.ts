import { Flashcard } from "./types";

export const DEFAULT_VOCABULARY: Flashcard[] = [
  {
    id: "1",
    word: "Apple",
    translation: "แอปเปิ้ล",
    pronunciation: "/ˈæp.əl/",
    example: "An apple a day keeps the doctor away.",
    exampleTranslation: "กินแอปเปิ้ลวันละผล ช่วยให้สุขภาพแข็งแรงห่างไกลหมอ",
    category: "ผลไม้ (Fruit)",
    correctCount: 0,
    incorrectCount: 0,
    mastered: false
  },
  {
    id: "2",
    word: "Beautiful",
    translation: "สวยงาม",
    pronunciation: "/ˈbjuː.tɪ.fəl/",
    example: "The sunset over the ocean was absolutely beautiful.",
    exampleTranslation: "พระอาทิตย์ตกดินเหนือมหาสมุทรนั้นช่างสวยงามอย่างยิ่ง",
    category: "คำคุณศัพท์ (Adjective)",
    correctCount: 0,
    incorrectCount: 0,
    mastered: false
  },
  {
    id: "3",
    word: "Create",
    translation: "สร้างสรรค์",
    pronunciation: "/kriˈeɪt/",
    example: "We want to create a warm and cozy home together.",
    exampleTranslation: "พวกเราต้องการสร้างสรรค์บ้านที่อบอุ่นและน่าอยู่ด้วยกัน",
    category: "คำกริยา (Verb)",
    correctCount: 0,
    incorrectCount: 0,
    mastered: false
  },
  {
    id: "4",
    word: "Discover",
    translation: "ค้นพบ",
    pronunciation: "/dɪˈskʌv.ər/",
    example: "Scientists hope to discover new treatments for diseases.",
    exampleTranslation: "นักวิทยาศาสตร์หวังว่าจะค้นพบวิธีการรักษาใหม่ๆ สำหรับโรคต่างๆ",
    category: "คำกริยา (Verb)",
    correctCount: 0,
    incorrectCount: 0,
    mastered: false
  },
  {
    id: "5",
    word: "Enthusiastic",
    translation: "กระตือรือร้น",
    pronunciation: "/ɪnˌθjuː.ziˈæs.tɪk/",
    example: "She was highly enthusiastic about learning new skills.",
    exampleTranslation: "เธอกระตือรือร้นเป็นอย่างมากเกี่ยวกับการเรียนรู้ทักษะใหม่ๆ",
    category: "คำคุณศัพท์ (Adjective)",
    correctCount: 0,
    incorrectCount: 0,
    mastered: false
  },
  {
    id: "6",
    word: "Adventure",
    translation: "การผจญภัย",
    pronunciation: "/ədˈven.tʃər/",
    example: "Life is either a daring adventure or nothing at all.",
    exampleTranslation: "ชีวิตไม่เป็นเพียงการผจญภัยที่ท้าทาย ก็คงไม่มีความหมายใดๆ",
    category: "คำนาม (Noun)",
    correctCount: 0,
    incorrectCount: 0,
    mastered: false
  },
  {
    id: "7",
    word: "Resilience",
    translation: "ความยืดหยุ่นทางใจ / การฟื้นตัว",
    pronunciation: "/rɪˈzɪl.jəns/",
    example: "Her emotional resilience helped her overcome the tragedy.",
    exampleTranslation: "ความยืดหยุ่นทางใจของเธอช่วยให้เธอก้าวผ่านช่วงเวลาอันเลวร้ายมาได้",
    category: "คำนาม (Noun)",
    correctCount: 0,
    incorrectCount: 0,
    mastered: false
  },
  {
    id: "8",
    word: "Harmony",
    translation: "ความกลมเกลียว / ความสามัคคี",
    pronunciation: "/ˈhɑː.mə.ni/",
    example: "We must learn to live in perfect harmony with nature.",
    exampleTranslation: "พวกเราต้องเรียนรู้ที่จะใช้ชีวิตให้กลมกลืนอย่างสมบูรณ์แบบกับธรรมชาติ",
    category: "คำนาม (Noun)",
    correctCount: 0,
    incorrectCount: 0,
    mastered: false
  }
];

export const AVAILABLE_CATEGORIES = [
  "คำนาม (Noun)",
  "คำกริยา (Verb)",
  "คำคุณศัพท์ (Adjective)",
  "คำวิเศษณ์ (Adverb)",
  "ผลไม้ (Fruit)",
  "อาหาร (Food)",
  "คำศัพท์ทั่วไป (General)",
  "อื่นๆ (Others)"
];

/**
 * Generates a beautiful stand-alone self-contained HTML file.
 * This contains full HTML, CSS (Tailwind CDN), custom premium styles,
 * and standard Vanilla JS using Web Speech Synthesis API, fully functional LocalStorage,
 * 3D flip card, vocabulary management, statistics, and sound buttons.
 * No omissions, gorgeous pastel design!
 */
export function generateSingleFileHtml(cards: Flashcard[]): string {
  const cardsJson = JSON.stringify(cards, null, 2);

  return `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>การ์ดคำศัพท์พลิกได้ (Flashcard App)</title>
  <!-- Google Fonts & Tailwind CSS CDN -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Mitr:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Mitr', 'Space Grotesk', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          }
        }
      }
    }
  </script>
  <style>
    /* Custom 3D Flip Utilities */
    .perspective-1000 {
      perspective: 1000px;
    }
    .transform-preserve-3d {
      transform-style: preserve-3d;
    }
    .backface-hidden {
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }
    .rotate-y-180 {
      transform: rotateY(180deg);
    }
    /* Hide scrollbars but keep functionality */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen text-slate-800 font-sans flex flex-col antialiased">

  <!-- Header -->
  <header class="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300 pointer-events-auto">
    <div class="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-100">
          🎴
        </div>
        <div>
          <h1 class="font-semibold text-lg text-slate-900 tracking-tight leading-none">การ์ดคำศัพท์พลิกได้</h1>
          <span class="text-xs text-indigo-500 font-medium">Active Recall Flashcard</span>
        </div>
      </div>
      
      <!-- Tab Controls -->
      <div class="flex bg-slate-100 p-1 rounded-xl">
        <button id="tab-play-btn" onclick="switchTab('play')" class="px-4 py-2 text-sm font-medium rounded-lg bg-white text-indigo-700 shadow-sm transition-all duration-200 flex items-center gap-2">
          🎯 ฝึกฝนศัพท์
        </button>
        <button id="tab-manage-btn" onclick="switchTab('manage')" class="px-4 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50/50 transition-all duration-200 flex items-center gap-2">
          ⚙️ คลังศัพท์
        </button>
      </div>
    </div>
  </header>

  <!-- Main Content Areas -->
  <main class="flex-grow max-w-4xl w-full mx-auto px-4 py-6 flex flex-col justify-center">

    <!-- TAB 1: PLAY FLASHCARDS -->
    <div id="tab-play" class="space-y-6">
      
      <!-- Statistics Dashboard -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <span class="text-xs text-slate-500">ทั้งหมดในระบบ</span>
          <span id="stat-total" class="text-xl font-bold text-slate-800 mt-0.5">0 คำ</span>
        </div>
        <div class="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <span class="text-xs text-green-600 font-medium">จดจำได้แล้ว</span>
          <span id="stat-mastered" class="text-xl font-bold text-green-600 mt-0.5">0 คำ</span>
        </div>
        <div class="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <span class="text-xs text-indigo-600 font-medium">ทบทวนในการเล่นนี้</span>
          <span id="stat-reviewed" class="text-xl font-bold text-indigo-600 mt-0.5">0 ครั้ง</span>
        </div>
        <div class="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <span class="text-xs text-amber-500 font-medium">🔥 ต่อเนื่องสูงสุด</span>
          <span id="stat-streak" class="text-xl font-bold text-amber-600 mt-0.5">0 ครั้ง</span>
        </div>
      </div>

      <!-- Mode Selector -->
      <div class="flex items-center justify-between bg-white/50 backdrop-blur-sm px-4 py-3 rounded-2xl border border-slate-100/80">
        <div class="flex items-center gap-2 text-sm text-slate-600">
          <span class="font-medium">โหมดการเล่น:</span>
          <label class="inline-flex items-center cursor-pointer ml-2">
            <input type="checkbox" id="mode-random" class="sr-only peer" checked>
            <div class="relative w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
            <span class="ms-3 text-sm font-medium text-slate-700" id="mode-label">สุ่มคำศัพท์</span>
          </label>
        </div>
        <button id="reset-session-btn" onclick="resetSessionStats()" class="text-xs text-slate-500 hover:text-indigo-600 hover:underline flex items-center gap-1 transition-all">
          🔄 รีเซ็ตสถิติรอบนี้
        </button>
      </div>

      <!-- Empty State Warning if no words -->
      <div id="play-empty-state" class="hidden bg-white/80 p-8 rounded-3xl text-center shadow-lg border border-slate-100 space-y-4 max-w-md mx-auto">
        <span class="text-5xl block animate-bounce">📭</span>
        <h3 class="font-bold text-xl text-slate-800">ไม่มีคำศัพท์ในระบบ</h3>
        <p class="text-slate-500 text-sm">ดูเหมือนคลังคำศัพท์ของคุณจะว่างเปล่า กรุณาเพิ่มคำศัพท์ใหม่หรือใช้คำศัพท์เริ่มต้นเพื่อเล่น</p>
        <button onclick="loadDefaultVocabularies()" class="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-xl transition-all shadow-md shadow-indigo-100">
          🌟 โหลดคำศัพท์เริ่มต้น 8 คำ
        </button>
      </div>

      <!-- The Core Flashcard Section -->
      <div id="play-card-area" class="relative max-w-md mx-auto h-[380px] perspective-1000 group cursor-pointer z-10">
        <!-- Inner Card -->
        <div id="flashcard" onclick="toggleFlip()" class="absolute w-full h-full transform-preserve-3d transition-transform duration-500 ease-out flex flex-col rounded-3xl shadow-xl shadow-indigo-100 hover:shadow-2xl hover:shadow-indigo-200 select-none bg-transparent">
          
          <!-- Front Side -->
          <div class="absolute w-full h-full backface-hidden bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-3xl p-6 flex flex-col justify-between">
            <!-- Badge & Floating actions -->
            <div class="flex justify-between items-center">
              <span id="card-tag-front" class="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold tracking-wider">GENERAL</span>
              <span id="card-index" class="text-xs text-slate-400 font-mono">1 / 10</span>
            </div>

            <!-- Central Content -->
            <div class="text-center space-y-4 flex-grow flex flex-col justify-center items-center py-4">
              <h2 id="card-word" class="font-bold text-5xl text-slate-800 tracking-tight break-words max-w-full font-sans">Apple</h2>
              <div class="flex items-center gap-2">
                <span id="card-pronunciation" class="text-sm text-slate-400 font-mono">/ˈæp.əl/</span>
                <button onclick="speakWord(event)" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 flex items-center justify-center transition-all focus:outline-none" title="ฟังการออกเสียง">
                  🔊
                </button>
              </div>
            </div>

            <!-- Bottom Prompt -->
            <div class="text-center pb-2">
              <p class="text-xs text-slate-400 animate-pulse">💡 คลิกตรงนี้เพื่อพลิกดูคำตอบ</p>
            </div>
          </div>

          <!-- Back Side -->
          <div class="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-indigo-900 to-slate-800 border-2 border-indigo-500 rounded-3xl p-6 flex flex-col justify-between text-white">
            <!-- Back Badge -->
            <div class="flex justify-between items-center">
              <span id="card-tag-back" class="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-semibold tracking-wider">MEANING</span>
              <span class="text-xs text-emerald-400 font-medium" id="card-status-badge">ทบทวนแล้ว</span>
            </div>

            <!-- Central Content -->
            <div class="text-center space-y-4 flex-grow flex flex-col justify-center items-center py-4 overflow-y-auto no-scrollbar">
              <h3 id="card-translation" class="font-bold text-3xl text-emerald-300 break-words max-w-full">แอปเปิ้ล</h3>
              
              <!-- Divider -->
              <div class="w-16 h-[2px] bg-white/20 my-2"></div>

              <!-- Translation examples -->
              <div id="card-example-container" class="space-y-2 text-left max-w-xs px-2">
                <p id="card-example" class="text-sm font-light text-slate-200 italic break-words leading-relaxed">"An apple a day keeps the doctor away."</p>
                <p id="card-example-translation" class="text-xs text-slate-400 break-words leading-normal">กินแอปเปิ้ลวันละผล ช่วยให้สุขภาพแข็งแรงห่างไกลหมอ</p>
              </div>
            </div>

            <!-- Bottom Active Recall Actions -->
            <div class="text-center pt-2">
              <p class="text-xs text-slate-400 mb-2.5">คุณจำคำศัพท์นี้ได้หรือไม่?</p>
              <div class="grid grid-cols-2 gap-2" onclick="event.stopPropagation()">
                <button onclick="markCardConfidence(false)" class="bg-rose-500/20 text-rose-300 hover:bg-rose-500/40 border border-rose-500/30 font-medium text-xs px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95">
                  ❌ ลืม / จำยาก
                </button>
                <button onclick="markCardConfidence(true)" class="bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/40 border border-emerald-500/30 font-medium text-xs px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95">
                  ✅ จำได้แล้ว
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Navigation & Quick Controls representing dynamic playing -->
      <div id="play-navigation" class="flex justify-between items-center max-w-md mx-auto gap-4 mt-4">
        <button onclick="goToPrevCard()" class="px-4 py-3 bg-white text-slate-600 hover:text-indigo-600 hover:bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-2 font-medium text-sm transition-all focus:outline-none flex-1 justify-center active:scale-95">
          ◀️ ก่อนหน้า
        </button>
        <button id="speaker-main-btn" onclick="speakCurrentWordFromMain()" class="w-12 h-12 rounded-2xl bg-white border border-slate-100 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 flex items-center justify-center transition-all focus:outline-none active:scale-95 shadow-sm" title="ฟังวิทยากรพูด">
          📢
        </button>
        <button onclick="goToNextCard()" class="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm transition-all shadow-md shadow-indigo-100 flex-1 active:scale-95">
          ข้อถัดไป (Next) ▶️
        </button>
      </div>

    </div>

    <!-- TAB 2: VOCABULARY MANAGEMENT -->
    <div id="tab-manage" class="hidden grid grid-cols-1 md:grid-cols-5 gap-6">
      
      <!-- Management sidebar: Form to add vocabulary -->
      <div class="md:col-span-2 space-y-4">
        <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div class="flex items-center gap-2 border-b border-slate-50 pb-3">
            <span class="text-xl">✍️</span>
            <div>
              <h2 class="font-semibold text-slate-800">เพิ่มคำใหม่</h2>
              <p class="text-xs text-slate-400">ระบุคำศัพท์คู่พร้อมความหมาย</p>
            </div>
          </div>

          <form id="vocab-form" onsubmit="addVocabulary(event)" class="space-y-3.5">
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">คำศัพท์ภาษาอังกฤษ *</label>
              <input type="text" id="input-word" required placeholder="เช่น Beautiful, Ocean" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">คำอ่าน / โฟเนติก (ถ้ามี)</label>
              <input type="text" id="input-pronunciation" placeholder="เช่น /ˈbjuː.tɪ.fəl/" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">ความหมาย / คำแปลภาษาไทย *</label>
              <input type="text" id="input-translation" required placeholder="เช่น สวยงาม, มหาสมุทร" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">หมวดหมู่</label>
              <select id="input-category" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-indigo-400 focus:outline-none transition-all">
                <option value="คำคุณศัพท์ (Adjective)">คำคุณศัพท์ (Adjective)</option>
                <option value="คำนาม (Noun)">คำนาม (Noun)</option>
                <option value="คำกริยา (Verb)">คำกริยา (Verb)</option>
                <option value="คำวิเศษณ์ (Adverb)">คำวิเศษณ์ (Adverb)</option>
                <option value="ผลไม้ (Fruit)">ผลไม้ (Fruit)</option>
                <option value="อาหาร (Food)">อาหาร (Food)</option>
                <option value="คำศัพท์ทั่วไป" selected>คำศัพท์ทั่วไป (General)</option>
                <option value="อื่นๆ (Others)">อื่นๆ (Others)</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">ประโยคตัวอย่างภาษาอังกฤษ</label>
              <textarea id="input-example" rows="2" placeholder="เช่น The sunset is beautiful." class="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300 resize-none"></textarea>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">คำแปลประโยคตัวอย่าง</label>
              <textarea id="input-example-translation" rows="2" placeholder="เช่น พระอาทิตย์ตกดินนั้นสวยงามมาก" class="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none transition-all placeholder:text-slate-300 resize-none"></textarea>
            </div>

            <button type="submit" class="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-1.5 active:scale-95">
              ➕ บันทึกข้อมูลลงการ์ด
            </button>
          </form>
        </div>

        <!-- Offline Export Option -->
        <div class="bg-indigo-50 border border-indigo-100/50 p-4 rounded-3xl space-y-2.5">
          <span class="text-sm font-semibold text-indigo-900 block flex items-center gap-1">💾 เซฟแอปไปเล่นออฟไลน์</span>
          <p class="text-xs text-indigo-700 leading-normal">คุณสามารถดาวน์โหลดคำศัพท์ทั้งหมดในระบบ พร้อมโค้ดทั้งหมด ไปแปลงเป็น<b>ไฟล์เดี่ยว (Single-HTML)</b> เพื่อนำไปเปิดใช้งานบนเครื่องเล่นหรือแจกจ่ายเพื่อนได้ โดยไม่ต้องเชื่อมเน็ต!</p>
          <button onclick="downloadStandaloneHtml()" class="w-full px-4 py-2.5 bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 text-xs font-bold rounded-xl transition-all shadow-sm active:scale-95 flex items-center justify-center gap-1.5">
            📥 ดาวน์โหลด Single-File HTML
          </button>
        </div>
      </div>

      <!-- Database Content View: List of all words -->
      <div class="md:col-span-3 space-y-4">
        <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[583px]">
          
          <div class="flex justify-between items-center border-b border-slate-50 pb-3 mb-3 shrink-0">
            <div class="flex items-center gap-2">
              <span class="text-xl">📂</span>
              <div>
                <h2 class="font-semibold text-slate-800">รายการคำศัพท์ค้างหน้าคลัง</h2>
                <p class="text-xs text-slate-400" id="vocab-total-count">พบ 0 รายการ</p>
              </div>
            </div>
            
            <div class="flex gap-2">
              <button onclick="loadDefaultVocabularies()" class="px-2.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium rounded-lg transition-all" title="โหลดค่ามาตรฐานหากคำศัพท์หาย">
                🔄 คืนค่าเริ่มต้น
              </button>
              <button onclick="clearAllVocabulary()" class="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium rounded-lg transition-all" title="ล้างคลังศัพท์ทั้งหมด">
                ⚠️ ล้างคลังทั้งหมด
              </button>
            </div>
          </div>

          <!-- List container with scroll -->
          <div id="vocab-list-container" class="flex-grow overflow-y-auto space-y-2 pr-1.5">
            <!-- Items injected dynamically -->
          </div>

        </div>
      </div>

    </div>

  </main>

  <!-- Footer Info -->
  <footer class="bg-white/50 border-t border-slate-100 py-4 mt-8 pointer-events-auto shrink-0 z-10">
    <div class="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400">
      <p>© 2026 การ์ดคำศัพท์พลิกได้ - เครื่องมือฝึก Active Recall จำศัพท์แม่นขึ้น</p>
      <div class="flex gap-4">
        <span>✅ ไม่ใช้ฐานข้อมูลคลาวด์ ปลอดภัยในเครื่องคุณ</span>
        <span onclick="loadDefaultVocabularies()" class="hover:text-indigo-600 cursor-pointer underline">กู้คืนระบบตัวอย่าง</span>
      </div>
    </div>
  </footer>

  <!-- Notification Popup -->
  <div id="toast-notif" class="fixed bottom-6 right-6 px-4 py-3 bg-slate-900 text-white text-xs rounded-2xl shadow-xl border border-slate-800 flex items-center gap-2 transition-all duration-300 opacity-0 pointer-events-none translate-y-2 z-50">
    <span id="toast-icon">✨</span>
    <span id="toast-msg">บันทึกเรียบร้อย!</span>
  </div>

  <!-- Vanilla JavaScript Logic -->
  <script>
    // Initial Vocab database matches the default list dynamically
    const DEFAULT_WORDS = ${cardsJson};

    // State Variables
    let vocabularyList = [];
    let currentCardIndex = 0;
    let isFlipped = false;
    let reviewedCount = 0;
    let streakCount = 0;

    // Initialize application
    window.addEventListener('DOMContentLoaded', () => {
      // Load data from LocalStorage
      const stored = localStorage.getItem('vocab_list_v1');
      if (stored) {
        try {
          vocabularyList = JSON.parse(stored);
        } catch (e) {
          vocabularyList = [...DEFAULT_WORDS];
        }
      } else {
        vocabularyList = [...DEFAULT_WORDS];
        saveToLocalStorage();
      }

      // Check if session values stored
      reviewedCount = Number(localStorage.getItem('reviewed_count_v1') || 0);
      streakCount = Number(localStorage.getItem('streak_count_v1') || 0);

      renderStats();
      renderPlayCard();
      renderVocabList();
    });

    // Save helpers
    function saveToLocalStorage() {
      localStorage.setItem('vocab_list_v1', JSON.stringify(vocabularyList));
      localStorage.setItem('reviewed_count_v1', reviewedCount.toString());
      localStorage.setItem('streak_count_v1', streakCount.toString());
    }

    // Switch between Play & Manage tabs
    function switchTab(tabId) {
      const playTab = document.getElementById('tab-play');
      const manageTab = document.getElementById('tab-manage');
      const playBtn = document.getElementById('tab-play-btn');
      const manageBtn = document.getElementById('tab-manage-btn');

      if (tabId === 'play') {
        playTab.classList.remove('hidden');
        manageTab.classList.add('hidden');
        playBtn.className = 'px-4 py-2 text-sm font-medium rounded-lg bg-white text-indigo-700 shadow-sm transition-all duration-200 flex items-center gap-2';
        manageBtn.className = 'px-4 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50/50 transition-all duration-200 flex items-center gap-2';
        
        // Reset flip state to prevent weird bugs when return
        isFlipped = false;
        document.getElementById('flashcard').classList.remove('rotate-y-180');
        renderPlayCard();
      } else {
        playTab.classList.add('hidden');
        manageTab.classList.remove('hidden');
        manageBtn.className = 'px-4 py-2 text-sm font-medium rounded-lg bg-white text-indigo-700 shadow-sm transition-all duration-200 flex items-center gap-2';
        playBtn.className = 'px-4 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50/50 transition-all duration-200 flex items-center gap-2';
        renderVocabList();
      }
    }

    // Show custom toast notification
    function showToast(message, icon = '✨') {
      const toast = document.getElementById('toast-notif');
      const toastMsg = document.getElementById('toast-msg');
      const toastIcon = document.getElementById('toast-icon');

      toastMsg.innerText = message;
      toastIcon.innerText = icon;
      toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
      toast.classList.add('opacity-100', 'translate-y-0');

      setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
      }, 2500);
    }

    // Render stats
    function renderStats() {
      document.getElementById('stat-total').innerText = vocabularyList.length + ' คำ';
      const mastered = vocabularyList.filter(v => v.mastered).length;
      document.getElementById('stat-mastered').innerText = mastered + ' คำ';
      document.getElementById('stat-reviewed').innerText = reviewedCount + ' ครั้ง';
      document.getElementById('stat-streak').innerText = streakCount + ' ครั้ง';
      document.getElementById('vocab-total-count').innerText = 'พบทั้งหมด ' + vocabularyList.length + ' รายการในระบบ';
    }

    // Flip action
    function toggleFlip() {
      isFlipped = !isFlipped;
      const card = document.getElementById('flashcard');
      if (isFlipped) {
        card.classList.add('rotate-y-180');
      } else {
        card.classList.remove('rotate-y-180');
      }
    }

    // Render currently selected play card
    function renderPlayCard() {
      const emptyState = document.getElementById('play-empty-state');
      const cardArea = document.getElementById('play-card-area');
      const navArea = document.getElementById('play-navigation');

      if (vocabularyList.length === 0) {
        emptyState.classList.remove('hidden');
        cardArea.classList.add('hidden');
        navArea.classList.add('hidden');
        return;
      }

      emptyState.classList.add('hidden');
      cardArea.classList.remove('hidden');
      navArea.classList.remove('hidden');

      if (currentCardIndex >= vocabularyList.length) {
        currentCardIndex = 0;
      }
      if (currentCardIndex < 0) {
        currentCardIndex = vocabularyList.length - 1;
      }

      const activeWord = vocabularyList[currentCardIndex];

      // Front assignments
      document.getElementById('card-index').innerText = (currentCardIndex + 1) + ' / ' + vocabularyList.length;
      document.getElementById('card-tag-front').innerText = (activeWord.category || 'GENERAL').toUpperCase();
      document.getElementById('card-word').innerText = activeWord.word;
      document.getElementById('card-pronunciation').innerText = activeWord.pronunciation || '/ - /';

      // Back assignments
      document.getElementById('card-tag-back').innerText = (activeWord.category || 'GENERAL').toUpperCase();
      document.getElementById('card-translation').innerText = activeWord.translation;

      // Mastered badge on back
      const badge = document.getElementById('card-status-badge');
      if (activeWord.mastered) {
        badge.innerText = '⭐ จำได้สมบูรณ์';
        badge.className = 'px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-xs font-semibold tracking-wider';
      } else {
        badge.innerText = '✏️ กำลังเรียนรู้';
        badge.className = 'px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold tracking-wider';
      }

      // Sentence Examples
      const exContainer = document.getElementById('card-example-container');
      if (activeWord.example) {
        exContainer.classList.remove('hidden');
        document.getElementById('card-example').innerText = '"' + activeWord.example + '"';
        document.getElementById('card-example-translation').innerText = activeWord.exampleTranslation || '';
      } else {
        exContainer.classList.add('hidden');
      }
    }

    // Speak single word using Web Speech API
    function speakWord(event) {
      if (event) {
        event.stopPropagation(); // Avoid flipping the card
      }
      if (vocabularyList.length === 0) return;
      const word = vocabularyList[currentCardIndex].word;
      
      const utter = new SpeechSynthesisUtterance(word);
      utter.lang = 'en-US';
      utter.rate = 0.85; // slightly slower for better listening
      window.speechSynthesis.speak(utter);
    }

    function speakCurrentWordFromMain() {
      speakWord(null);
    }

    // Confidence ratings: Active Recall system
    function markCardConfidence(isCorrect) {
      if (vocabularyList.length === 0) return;
      const currentWord = vocabularyList[currentCardIndex];

      reviewedCount++;

      if (isCorrect) {
        // Mark as learned/confident
        currentWord.correctCount = (currentWord.correctCount || 0) + 1;
        streakCount++;
        currentWord.mastered = true;
        showToast('เก่งมาก! ศัพท์คำนี้ถูกทำเครื่องหมายว่าจำได้', '🎉');
      } else {
        currentWord.incorrectCount = (currentWord.incorrectCount || 0) + 1;
        streakCount = 0; // reset streak
        currentWord.mastered = false;
        showToast('สู้ๆ นะ ทบทวนบ่อยๆ เดี๋ยวจะเก่งขึ้นเอง!', '🔥');
      }

      saveToLocalStorage();
      renderStats();

      // Auto-flip back first safely before moving next
      setTimeout(() => {
        isFlipped = false;
        document.getElementById('flashcard').classList.remove('rotate-y-180');
        
        // Stagger slightly before shifting vocab
        setTimeout(() => {
          goToNextCard();
        }, 300);
      }, 500);
    }

    // Navigation trigger
    function goToNextCard() {
      if (vocabularyList.length === 0) return;

      const isRandom = document.getElementById('mode-random').checked;
      isFlipped = false;
      document.getElementById('flashcard').classList.remove('rotate-y-180');

      if (isRandom && vocabularyList.length > 2) {
        let newIdx = currentCardIndex;
        while (newIdx === currentCardIndex) {
          newIdx = Math.floor(Math.random() * vocabularyList.length);
        }
        currentCardIndex = newIdx;
      } else {
        currentCardIndex = (currentCardIndex + 1) % vocabularyList.length;
      }

      setTimeout(() => {
        renderPlayCard();
      }, 150);
    }

    // Go backwards
    function goToPrevCard() {
      if (vocabularyList.length === 0) return;
      isFlipped = false;
      document.getElementById('flashcard').classList.remove('rotate-y-180');

      currentCardIndex = (currentCardIndex - 1 + vocabularyList.length) % vocabularyList.length;
      setTimeout(() => {
        renderPlayCard();
      }, 150);
    }

    // Reset current score streak
    function resetSessionStats() {
      reviewedCount = 0;
      streakCount = 0;
      saveToLocalStorage();
      renderStats();
      showToast('รีเซ็ตสถิติรอบนี้เรียบร้อย', '🔄');
    }

    // List & Add Vocab actions
    function renderVocabList() {
      const container = document.getElementById('vocab-list-container');
      container.innerHTML = '';

      if (vocabularyList.length === 0) {
        container.innerHTML = \`
          <div class="h-44 flex flex-col items-center justify-center text-slate-400 gap-1.5 border border-dashed border-slate-100 rounded-2xl">
            <span class="text-4xl text-slate-300">🍃</span>
            <span class="text-sm">ไม่มีคำศัพท์ในระบบขณะนี้</span>
          </div>
        \`;
        return;
      }

      vocabularyList.forEach((wordObj, i) => {
        const item = document.createElement('div');
        item.className = 'p-3 bg-slate-50 border border-slate-100/80 hover:border-indigo-100 hover:bg-indigo-50/20 rounded-xl transition-all flex justify-between items-center gap-4';
        item.innerHTML = \`
          <div class="flex-grow min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-bold text-slate-800 text-sm md:text-base truncate">\${wordObj.word}</span>
              \${wordObj.pronunciation ? \`<span class="text-xs text-slate-400 font-mono hidden sm:inline">\${wordObj.pronunciation}</span>\` : ''}
              <span class="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-md text-[10px] uppercase font-mono">\${wordObj.category || 'คำนาม'}</span>
            </div>
            <div class="text-slate-500 text-xs md:text-sm mt-0.5 truncate flex items-center gap-1.5">
              <span>👉 \${wordObj.translation}</span>
              \${wordObj.mastered ? '<span class="text-[10px] text-amber-500 font-medium">⭐ รู้แล้ว</span>' : ''}
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button onclick="speakSpecificWord('\${wordObj.word.replace(/'/g, "\\\\'")}')" class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white bg-slate-100/50 rounded-lg transition-all focus:outline-none" title="ฟังการออกเสียง">
              🔊
            </button>
            <button onclick="deleteVocab('\${wordObj.id}')" class="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all focus:outline-none" title="ลบการ์ดนี้">
              🗑️
            </button>
          </div>
        \`;
        container.appendChild(item);
      });
    }

    // Speak helper for inline list
    function speakSpecificWord(word) {
      const utter = new SpeechSynthesisUtterance(word);
      utter.lang = 'en-US';
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    }

    // Add dictionary
    function addVocabulary(event) {
      event.preventDefault();

      const inputWord = document.getElementById('input-word');
      const inputTranslation = document.getElementById('input-translation');
      const inputPronunciation = document.getElementById('input-pronunciation');
      const inputCategory = document.getElementById('input-category');
      const inputExample = document.getElementById('input-example');
      const inputExampleTranslation = document.getElementById('input-example-translation');

      const word = inputWord.value.trim();
      const translation = inputTranslation.value.trim();

      if (!word || !translation) return;

      const newVocab = {
        id: Date.now().toString(),
        word,
        translation,
        pronunciation: inputPronunciation.value.trim() || undefined,
        category: inputCategory.value,
        example: inputExample.value.trim() || undefined,
        exampleTranslation: inputExampleTranslation.value.trim() || undefined,
        correctCount: 0,
        incorrectCount: 0,
        mastered: false
      };

      // Unshift to place in front of list
      vocabularyList.unshift(newVocab);
      saveToLocalStorage();

      // Reset Form fields
      document.getElementById('vocab-form').reset();
      
      // Update displays
      renderStats();
      renderVocabList();
      showToast('เพิ่มคำศัพท์ "' + word + '" เข้าคลังเรียบร้อย!', '✨');
    }

    // Delete single word
    function deleteVocab(id) {
      if (confirm('คุณแน่ใจว่าต้องการลบคำศัพท์การ์ดใบนี้ใช่ไหม?')) {
        vocabularyList = vocabularyList.filter(v => v.id !== id);
        saveToLocalStorage();
        renderStats();
        renderVocabList();
        showToast('ลบการ์ดคำศัพท์เรียบร้อย!', '🗑️');
      }
    }

    // Clear all
    function clearAllVocabulary() {
      if (confirm('คำเตือน! คุณแน่ใจว่าต้องการลบคำศัพท์ทั้งหมดออกคลังใช่ไหม? ข้อมูลที่เพิ่มทั้งหมดจะหายไปทันที')) {
        vocabularyList = [];
        saveToLocalStorage();
        renderStats();
        renderVocabList();
        showToast('ล้างคลังศัพท์หมดเรียบร้อย!', '⚠️');
      }
    }

    // Load Default Vocabs
    function loadDefaultVocabularies() {
      if (confirm('คุณต้องการนำคำศัพท์ตัวอย่าง (8 คำหลัก) โหลดทับลงในฐานข้อมูลใช่ไหม? (หากพิมพ์สะสมไว้ ตัวนั้นจะไม่หายไป แต่จะโหลดต้นฉบับกลับมาคู่กัน)')) {
        // filter out matches to avoid exact duplicates
        const existingWords = new Set(vocabularyList.map(v => v.word.toLowerCase()));
        const toAdd = DEFAULT_WORDS.filter(w => !existingWords.has(w.word.toLowerCase()));
        
        vocabularyList = [...toAdd, ...vocabularyList];
        saveToLocalStorage();
        
        renderStats();
        renderVocabList();
        renderPlayCard();
        showToast('คืนค่าคำศัพท์ตัวอย่างเรียบร้อย ละแวกนี้พร้อมเล่น!', '🌟');
      }
    }

    // Self generation package downloaded as Single HTML
    function downloadStandaloneHtml() {
      const activeData = vocabularyList;
      const dataStr = JSON.stringify(activeData, null, 2);
      
      // We will reconstruct the exact active file contents dynamically but loading in their customized saved words!
      let htmlTemplate = \`<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>การ์ดคำศัพท์พลิกได้ (Flashcard App)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Mitr:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Mitr', 'Space Grotesk', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          }
        }
      }
    }
  </script>
  <style>
    .perspective-1000 { perspective: 1000px; }
    .transform-preserve-3d { transform-style: preserve-3d; }
    .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
    .rotate-y-180 { transform: rotateY(180deg); }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  </style>
</head>
<body class="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 min-h-screen text-slate-800 font-sans flex flex-col antialiased">
  <header class="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300">
    <div class="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-md">🎴</div>
        <div>
          <h1 class="font-semibold text-lg text-slate-900 tracking-tight leading-none text-left">การ์ดคำศัพท์พลิกได้</h1>
          <span class="text-xs text-indigo-500 font-medium">Active Recall Standalone App</span>
        </div>
      </div>
      <div class="flex bg-slate-100 p-1 rounded-xl">
        <button id="tab-play-btn" onclick="switchTab('play')" class="px-4 py-2 text-sm font-medium rounded-lg bg-white text-indigo-700 shadow-sm transition-all flex items-center gap-2">🎯 ฝึกฝนศัพท์</button>
        <button id="tab-manage-btn" onclick="switchTab('manage')" class="px-4 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50/50 transition-all flex items-center gap-2">⚙️ คลังศัพท์</button>
      </div>
    </div>
  </header>
  <main class="flex-grow max-w-4xl w-full mx-auto px-4 py-6 flex flex-col justify-center">
    <div id="tab-play" class="space-y-6">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <span class="text-xs text-slate-500">ทั้งหมดในระบบ</span>
          <span id="stat-total" class="text-xl font-bold text-slate-800 mt-0.5">0 คำ</span>
        </div>
        <div class="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <span class="text-xs text-green-600 font-medium">จดจำได้แล้ว</span>
          <span id="stat-mastered" class="text-xl font-bold text-green-600 mt-0.5">0 คำ</span>
        </div>
        <div class="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <span class="text-xs text-indigo-600 font-medium">ทบทวนรอบนี้</span>
          <span id="stat-reviewed" class="text-xl font-bold text-indigo-600 mt-0.5">0 ครั้ง</span>
        </div>
        <div class="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <span class="text-xs text-amber-500 font-medium">🔥 ต่อเนื่องสูงสุด</span>
          <span id="stat-streak" class="text-xl font-bold text-amber-600 mt-0.5">0 ครั้ง</span>
        </div>
      </div>
      <div class="flex items-center justify-between bg-white/50 backdrop-blur-sm px-4 py-3 rounded-2xl border border-slate-100">
        <div class="flex items-center gap-2 text-sm text-slate-600">
          <span class="font-medium">โหมดการเล่น:</span>
          <label class="inline-flex items-center cursor-pointer ml-2">
            <input type="checkbox" id="mode-random" class="sr-only peer" checked>
            <div class="relative w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-indigo-500 after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
            <span class="ms-3 text-sm font-medium text-slate-700">สุ่มคำศัพท์</span>
          </label>
        </div>
        <button onclick="resetSessionStats()" class="text-xs text-slate-500 hover:text-indigo-600 hover:underline">🔄 รีเซ็ตสถิติรอบนี้</button>
      </div>
      <div id="play-empty-state" class="hidden bg-white/80 p-8 rounded-3xl text-center shadow-lg border border-slate-100 space-y-4 max-w-md mx-auto">
        <span class="text-5xl block animate-bounce">📭</span>
        <h3 class="font-bold text-xl text-slate-800">ไม่มีคำศัพท์ในระบบ</h3>
        <p class="text-slate-500 text-sm">กรุณาเพิ่มคำศัพท์ใหม่บนแถบคลังคำศัพท์สำหรับการเล่น</p>
      </div>
      <div id="play-card-area" class="relative max-w-md mx-auto h-[380px] perspective-1000 group cursor-pointer">
        <div id="flashcard" onclick="toggleFlip()" class="absolute w-full h-full transform-preserve-3d transition-transform duration-500 ease-out flex flex-col rounded-3xl shadow-xl bg-transparent">
          <div class="absolute w-full h-full backface-hidden bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-3xl p-6 flex flex-col justify-between">
            <div class="flex justify-between items-center">
              <span id="card-tag-front" class="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold tracking-wider">GENERAL</span>
              <span id="card-index" class="text-xs text-slate-400 font-mono">1 / 10</span>
            </div>
            <div class="text-center space-y-4 flex-grow flex flex-col justify-center items-center py-4">
              <h2 id="card-word" class="font-bold text-5xl text-slate-800 tracking-tight break-words max-w-full">Apple</h2>
              <div class="flex items-center gap-2">
                <span id="card-pronunciation" class="text-sm text-slate-400 font-mono">/ˈæp.əl/</span>
                <button onclick="speakWord(event)" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 flex items-center justify-center transition-all focus:outline-none">🔊</button>
              </div>
            </div>
            <div class="text-center pb-2">
              <p class="text-xs text-slate-400 animate-pulse">💡 คลิกตรงนี้เพื่อพลิกดูคำตอบ</p>
            </div>
          </div>
          <div class="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-indigo-900 to-slate-800 border-2 border-indigo-500 rounded-3xl p-6 flex flex-col justify-between text-white">
            <div class="flex justify-between items-center">
              <span id="card-tag-back" class="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-semibold tracking-wider">MEANING</span>
              <span class="text-xs text-indigo-300 font-medium" id="card-status-badge">กำลังเรียนรู้</span>
            </div>
            <div class="text-center space-y-4 flex-grow flex flex-col justify-center items-center py-4 overflow-y-auto no-scrollbar">
              <h3 id="card-translation" class="font-bold text-3xl text-emerald-300 break-words max-w-full">แอปเปิ้ล</h3>
              <div class="w-16 h-[2px] bg-white/20 my-2"></div>
              <div id="card-example-container" class="space-y-2 text-left max-w-xs px-2">
                <p id="card-example" class="text-sm font-light text-slate-200 italic break-words leading-relaxed">"An apple a day keeps the doctor away."</p>
                <p id="card-example-translation" class="text-xs text-slate-400 break-words leading-normal">กินแอปเปิ้ลวันละผล ช่วยให้สุขภาพแข็งแรงห่างไกลหมอ</p>
              </div>
            </div>
            <div class="text-center pt-2">
              <p class="text-xs text-slate-400 mb-2.5">คุณจำคำศัพท์นี้ได้หรือไม่?</p>
              <div class="grid grid-cols-2 gap-2" onclick="event.stopPropagation()">
                <button onclick="markCardConfidence(false)" class="bg-rose-500/20 text-rose-300 hover:bg-rose-500/40 border border-rose-500/30 font-medium text-xs px-3 py-2.5 rounded-xl transition-all cursor-pointer active:scale-95">❌ ลืม / จำยาก</button>
                <button onclick="markCardConfidence(true)" class="bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/40 border border-emerald-500/30 font-medium text-xs px-3 py-2.5 rounded-xl transition-all cursor-pointer active:scale-95">✅ จำได้แล้ว</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="play-navigation" class="flex justify-between items-center max-w-md mx-auto gap-4 mt-4">
        <button onclick="goToPrevCard()" class="px-4 py-3 bg-white text-slate-600 hover:text-indigo-600 hover:bg-slate-50 border border-slate-100 rounded-2xl flex-1 justify-center flex items-center gap-2 font-medium text-sm transition-all active:scale-95">◀️ ก่อนหน้า</button>
        <button onclick="speakWord(null)" class="w-12 h-12 rounded-2xl bg-white border border-slate-100 text-slate-600 hover:text-indigo-600 hover:bg-slate-50 flex items-center justify-center transition-all active:scale-95 shadow-sm">📢</button>
        <button onclick="goToNextCard()" class="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl flex-1 justify-center flex items-center justify-center gap-2 font-semibold text-sm transition-all shadow-md active:scale-95">ข้อถัดไป ▶️</button>
      </div>
    </div>
    <div id="tab-manage" class="hidden grid grid-cols-1 md:grid-cols-5 gap-6">
      <div class="md:col-span-2 space-y-4">
        <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div class="flex items-center gap-2 border-b border-slate-50 pb-3">
            <span class="text-xl">✍️</span>
            <div>
              <h2 class="font-semibold text-slate-800 text-left">เพิ่มคำใหม่</h2>
              <p class="text-xs text-slate-400 text-left">ระบุคำศัพท์คู่พร้อมความหมาย</p>
            </div>
          </div>
          <form id="vocab-form" onsubmit="addVocabulary(event)" class="space-y-3.5 text-left">
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">คำศัพท์ภาษาอังกฤษ *</label>
              <input type="text" id="input-word" required placeholder="เช่น Beautiful" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none placeholder:text-slate-300">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">คำอ่าน (Phonetic)</label>
              <input type="text" id="input-pronunciation" placeholder="เช่น /ˈbjuː.tɪ.fəl/" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none placeholder:text-slate-300">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">ความหมายภาษาไทย *</label>
              <input type="text" id="input-translation" required placeholder="เช่น สวยงาม" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none placeholder:text-slate-300">
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">หมวดหมู่</label>
              <select id="input-category" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-indigo-400 focus:outline-none">
                <option value="คำคุณศัพท์ (Adjective)">คำคุณศัพท์ (Adjective)</option>
                <option value="คำนาม (Noun)">คำนาม (Noun)</option>
                <option value="คำกริยา (Verb)">คำกริยา (Verb)</option>
                <option value="คำวิเศษณ์ (Adverb)">คำวิเศษณ์ (Adverb)</option>
                <option value="ผลไม้ (Fruit)">ผลไม้ (Fruit)</option>
                <option value="อาหาร (Food)">อาหาร (Food)</option>
                <option value="คำศัพท์ทั่วไป" selected>คำศัพท์ทั่วไป (General)</option>
                <option value="อื่นๆ (Others)">อื่นๆ (Others)</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">ประโยคตัวอย่างภาษาอังกฤษ</label>
              <textarea id="input-example" rows="2" placeholder="เช่น The sunset was beautiful." class="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none placeholder:text-slate-300 resize-none"></textarea>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">คำแปลประโยคตัวอย่าง</label>
              <textarea id="input-example-translation" rows="2" placeholder="เช่น พระอาทิตย์ตกดินนั้นสวยงาม" class="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-400 focus:outline-none placeholder:text-slate-300 resize-none"></textarea>
            </div>
            <button type="submit" class="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm shadow-md active:scale-95 flex items-center justify-center gap-1.5">➕ บันทึกข้อมูลลงการ์ด</button>
          </form>
        </div>
      </div>
      <div class="md:col-span-3 space-y-4">
        <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[583px]">
          <div class="flex justify-between items-center border-b border-slate-50 pb-3 mb-3 shrink-0">
            <div class="flex items-center gap-2">
              <span class="text-xl">📂</span>
              <div>
                <h2 class="font-semibold text-slate-800 text-left">รายการในคลังคำศัพท์</h2>
                <p class="text-xs text-slate-400 text-left" id="vocab-total-count">พบ 0 รายการ</p>
              </div>
            </div>
            <div class="flex gap-2">
              <button onclick="restoreSample()" class="px-2.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium rounded-lg">🔄 ค่าเริ่มต้น</button>
              <button onclick="clearAll()" class="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium rounded-lg">⚠️ ลบทั้งหมด</button>
            </div>
          </div>
          <div id="vocab-list-container" class="flex-grow overflow-y-auto space-y-2 pr-1.5 text-left"></div>
        </div>
      </div>
    </div>
  </main>
  <footer class="bg-white/50 border-t border-slate-100 py-4 mt-8 shrink-0">
    <div class="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400">
      <p>© 2026 การ์ดคำศัพท์พลิกได้ - Active Recall Offline Web App</p>
      <div class="flex gap-4">
        <span>✅ แอปรองรับการเล่นและเซฟถาวรแบบออฟไลน์สำเร็จรูปในไฟล์ย่อยอันเดียว</span>
      </div>
    </div>
  </footer>
  <div id="toast-notif" class="fixed bottom-6 right-6 px-4 py-3 bg-slate-900 text-white text-xs rounded-2xl shadow-xl flex items-center gap-2 transition-all duration-300 opacity-0 pointer-events-none translate-y-2 z-50">
    <span id="toast-icon">✨</span>
    <span id="toast-msg">บันทึกสำเร็จ</span>
  </div>
  <script>
    let vocabularyList = \${dataStr};
    let currentCardIndex = 0;
    let isFlipped = false;
    let reviewedCount = 0;
    let streakCount = 0;

    window.addEventListener('DOMContentLoaded', () => {
      const stored = localStorage.getItem('vocab_list_v1');
      if (stored) {
        try { vocabularyList = JSON.parse(stored); } catch (e) {}
      }
      reviewedCount = Number(localStorage.getItem('reviewed_count_v1') || 0);
      streakCount = Number(localStorage.getItem('streak_count_v1') || 0);
      renderStats();
      renderPlayCard();
      renderVocabList();
    });

    function save() {
      localStorage.setItem('vocab_list_v1', JSON.stringify(vocabularyList));
      localStorage.setItem('reviewed_count_v1', reviewedCount.toString());
      localStorage.setItem('streak_count_v1', streakCount.toString());
    }

    function switchTab(tabId) {
      const playTab = document.getElementById('tab-play');
      const manageTab = document.getElementById('tab-manage');
      const playBtn = document.getElementById('tab-play-btn');
      const manageBtn = document.getElementById('tab-manage-btn');
      isFlipped = false;
      document.getElementById('flashcard').classList.remove('rotate-y-180');
      if (tabId === 'play') {
        playTab.classList.remove('hidden');
        manageTab.classList.add('hidden');
        playBtn.className = 'px-4 py-2 text-sm font-medium rounded-lg bg-white text-indigo-700 shadow-sm transition-all flex items-center gap-2';
        manageBtn.className = 'px-4 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50/50 transition-all flex items-center gap-2';
        renderPlayCard();
      } else {
        playTab.classList.add('hidden');
        manageTab.classList.remove('hidden');
        manageBtn.className = 'px-4 py-2 text-sm font-medium rounded-lg bg-white text-indigo-700 shadow-sm transition-all flex items-center gap-2';
        playBtn.className = 'px-4 py-2 text-sm font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50/50 transition-all flex items-center gap-2';
        renderVocabList();
      }
    }

    function showToast(msg, icon = '✨') {
      const toast = document.getElementById('toast-notif');
      document.getElementById('toast-msg').innerText = msg;
      document.getElementById('toast-icon').innerText = icon;
      toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
      toast.classList.add('opacity-100', 'translate-y-0');
      setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
      }, 2500);
    }

    function renderStats() {
      document.getElementById('stat-total').innerText = vocabularyList.length + ' คำ';
      document.getElementById('stat-mastered').innerText = vocabularyList.filter(v => v.mastered).length + ' คำ';
      document.getElementById('stat-reviewed').innerText = reviewedCount + ' ครั้ง';
      document.getElementById('stat-streak').innerText = streakCount + ' ครั้ง';
      document.getElementById('vocab-total-count').innerText = 'พบทั้งหมด ' + vocabularyList.length + ' รายการในระบบ';
    }

    function toggleFlip() {
      isFlipped = !isFlipped;
      const card = document.getElementById('flashcard');
      if (isFlipped) { card.classList.add('rotate-y-180'); }
      else { card.classList.remove('rotate-y-180'); }
    }

    function renderPlayCard() {
      const emptyState = document.getElementById('play-empty-state');
      const cardArea = document.getElementById('play-card-area');
      const navArea = document.getElementById('play-navigation');
      if (vocabularyList.length === 0) {
        emptyState.classList.remove('hidden'); cardArea.classList.add('hidden'); navArea.classList.add('hidden');
        return;
      }
      emptyState.classList.add('hidden'); cardArea.classList.remove('hidden'); navArea.classList.remove('hidden');
      if (currentCardIndex >= vocabularyList.length) currentCardIndex = 0;
      if (currentCardIndex < 0) currentCardIndex = vocabularyList.length - 1;
      const activeWord = vocabularyList[currentCardIndex];
      document.getElementById('card-index').innerText = (currentCardIndex + 1) + ' / ' + vocabularyList.length;
      document.getElementById('card-tag-front').innerText = (activeWord.category || 'GENERAL').toUpperCase();
      document.getElementById('card-word').innerText = activeWord.word;
      document.getElementById('card-pronunciation').innerText = activeWord.pronunciation || '/ - /';
      document.getElementById('card-tag-back').innerText = (activeWord.category || 'GENERAL').toUpperCase();
      document.getElementById('card-translation').innerText = activeWord.translation;
      const badge = document.getElementById('card-status-badge');
      if (activeWord.mastered) {
        badge.innerText = '⭐ จำได้สมบูรณ์';
        badge.className = 'px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-xs font-semibold tracking-wider';
      } else {
        badge.innerText = '✏️ กำลังเรียนรู้';
        badge.className = 'px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold tracking-wider';
      }
      const exContainer = document.getElementById('card-example-container');
      if (activeWord.example) {
        exContainer.classList.remove('hidden');
        document.getElementById('card-example').innerText = '"' + activeWord.example + '"';
        document.getElementById('card-example-translation').innerText = activeWord.exampleTranslation || '';
      } else { exContainer.classList.add('hidden'); }
    }

    function speakWord(event) {
      if (event) event.stopPropagation();
      if (vocabularyList.length === 0) return;
      const word = vocabularyList[currentCardIndex].word;
      const utter = new SpeechSynthesisUtterance(word);
      utter.lang = 'en-US';
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
    }

    function markCardConfidence(isCorrect) {
      if (vocabularyList.length === 0) return;
      const currentWord = vocabularyList[currentCardIndex];
      reviewedCount++;
      if (isCorrect) {
        currentWord.correctCount = (currentWord.correctCount || 0) + 1;
        streakCount++;
        currentWord.mastered = true;
        showToast('เก่งมาก! ทำได้ดีมาก', '🎉');
      } else {
        currentWord.incorrectCount = (currentWord.incorrectCount || 0) + 1;
        streakCount = 0;
        currentWord.mastered = false;
        showToast('สู้ๆ นะ เดี๋ยวก็จำได้!', '🔥');
      }
      save();
      renderStats();
      setTimeout(() => {
        isFlipped = false;
        document.getElementById('flashcard').classList.remove('rotate-y-180');
        setTimeout(() => { goToNextCard(); }, 300);
      }, 500);
    }

    function goToNextCard() {
      if (vocabularyList.length === 0) return;
      const isRandom = document.getElementById('mode-random').checked;
      isFlipped = false;
      document.getElementById('flashcard').classList.remove('rotate-y-180');
      if (isRandom && vocabularyList.length > 2) {
        let newIdx = currentCardIndex;
        while (newIdx === currentCardIndex) { newIdx = Math.floor(Math.random() * vocabularyList.length); }
        currentCardIndex = newIdx;
      } else {
        currentCardIndex = (currentCardIndex + 1) % vocabularyList.length;
      }
      setTimeout(() => { renderPlayCard(); }, 150);
    }

    function goToPrevCard() {
      if (vocabularyList.length === 0) return;
      isFlipped = false;
      document.getElementById('flashcard').classList.remove('rotate-y-180');
      currentCardIndex = (currentCardIndex - 1 + vocabularyList.length) % vocabularyList.length;
      setTimeout(() => { renderPlayCard(); }, 150);
    }

    function resetSessionStats() {
      reviewedCount = 0; streakCount = 0; save(); renderStats(); showToast('รีเซ็ตสถิติรอบนี้เรียบร้อย', '🔄');
    }

    function renderVocabList() {
      const container = document.getElementById('vocab-list-container');
      container.innerHTML = '';
      if (vocabularyList.length === 0) {
        container.innerHTML = '<div class="h-44 flex flex-col items-center justify-center text-slate-400 gap-1.5 border border-dashed border-slate-100 rounded-2xl"><span class="text-4xl">🍃</span><span class="text-sm">ไม่มีคำศัพท์ในขณะนี้</span></div>';
        return;
      }
      vocabularyList.forEach((wordObj, i) => {
        const item = document.createElement('div');
        item.className = 'p-3 bg-slate-50 border border-slate-100 hover:bg-neutral-50 rounded-xl flex justify-between items-center gap-4';
        item.innerHTML = \`<div class="flex-grow min-w-0">
          <div class="flex items-center gap-2">
            <span class="font-bold text-slate-800 text-sm truncate">\${wordObj.word}</span>
            \${wordObj.pronunciation ? \`<span class="text-xs text-slate-400 font-mono">\${wordObj.pronunciation}</span>\` : ''}
            <span class="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-md text-[10px] font-mono">\${wordObj.category || 'ทั่วไป'}</span>
          </div>
          <div class="text-slate-500 text-xs mt-0.5 truncate flex items-center gap-1.5">
            <span>👉 \${wordObj.translation}</span>
            \${wordObj.mastered ? '<span class="text-[10px] text-amber-500 font-medium">⭐ รู้แล้ว</span>' : ''}
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="speakSpecificWord('\${wordObj.word.replace(/'/g, "\\\\'")}')" class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg">🔊</button>
          <button onclick="deleteVocab('\${wordObj.id}')" class="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg">🗑️</button>
        </div>\`;
        container.appendChild(item);
      });
    }

    function speakSpecificWord(w) {
      const utter = new SpeechSynthesisUtterance(w);
      utter.lang = 'en-US';
      window.speechSynthesis.speak(utter);
    }

    function addVocabulary(event) {
      event.preventDefault();
      const word = document.getElementById('input-word').value.trim();
      const translation = document.getElementById('input-translation').value.trim();
      const pronunciation = document.getElementById('input-pronunciation').value.trim();
      const category = document.getElementById('input-category').value;
      const example = document.getElementById('input-example').value.trim();
      const exampleTranslation = document.getElementById('input-example-translation').value.trim();
      if (!word || !translation) return;

      const newVocab = {
        id: Date.now().toString(), word, translation,
        pronunciation: pronunciation || undefined, category,
        example: example || undefined, exampleTranslation: exampleTranslation || undefined,
        correctCount: 0, incorrectCount: 0, mastered: false
      };
      vocabularyList.unshift(newVocab);
      save();
      document.getElementById('vocab-form').reset();
      renderStats(); renderVocabList();
      showToast('เพิ่ม "' + word + '" เข้าคลังเรียบร้อย!', '✨');
    }

    function deleteVocab(id) {
      if (confirm('ยืนยันลบคำนี้ใช่หรือไม่?')) {
        vocabularyList = vocabularyList.filter(v => v.id !== id);
        save(); renderStats(); renderVocabList();
        showToast('ลบสำเร็จ!', '🗑️');
      }
    }

    function clearAll() {
      if (confirm('ยืนยันลบคลังทั้งหมด?')) {
        vocabularyList = []; save(); renderStats(); renderVocabList();
        showToast('ล้างคลังศัพท์เรียบร้อย!', '⚠️');
      }
    }

    function restoreSample() {
      if (confirm('กู้คืนคำจำลองเริ่มต้น?')) {
        localStorage.removeItem('vocab_list_v1');
        window.location.reload();
      }
    }
  </script>
</body>
</html>\`;

      const blob = new Blob([htmlTemplate], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'card-flip-vocabulary.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('ดาวน์โหลดแอปรองรับการเล่นออฟไลน์สำเร็จ!', '💾');
    }
  </script>
</body>
</html>`;
}
