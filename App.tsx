import React, { useState, useMemo } from 'react';
import { VERSES } from './constants';
import { Language } from './types';
import { Search, BookOpen, Heart, Compass, Filter, Sparkles, BookMarked, Quote, LayoutGrid, Table as TableIcon } from 'lucide-react';

// Enhanced Quran Text Component
const QuranText: React.FC<{ text: string }> = ({ text }) => {
  // Regex to match derivatives of Taqwa/Muttaqin
  const regex = /((?:و?ل?ب?ف?)(?:المتقين|متقين|اتقوا|تتقون|تتقوا|يتق|اتقى|التقوى|أتقاكم|تقيا|يتقون)(?:\s|$|[^\u0621-\u064A]))/g;
  
  const parts = text.split(regex);

  return (
    <div className="relative w-full">
      <p className="font-quran text-xl md:text-2xl leading-[2.4] md:leading-[2.6] text-royal-900 text-center" dir="rtl">
        {parts.map((part, i) => {
          if (regex.test(part)) {
            return (
              <span key={i} className="text-gold-700 font-bold bg-gold-50/50 rounded px-1 decoration-gold-200 decoration-1 underline-offset-4">
                {part}
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </p>
    </div>
  );
};

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPart, setSelectedPart] = useState<number | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [language, setLanguage] = useState<Language>('ar');

  const filteredVerses = useMemo(() => {
    return VERSES.filter((verse) => {
      const traitText = verse.trait[language];
      const guidanceText = verse.guidance[language];
      const categoryText = verse.category[language];
      const sourceText = verse.source[language];

      const matchesSearch = 
        traitText.includes(searchTerm) || 
        guidanceText.includes(searchTerm) ||
        verse.verseText.includes(searchTerm) ||
        sourceText.includes(searchTerm) ||
        categoryText.includes(searchTerm);
      
      const matchesPart = selectedPart === 'all' || verse.part === selectedPart;

      return matchesSearch && matchesPart;
    });
  }, [searchTerm, selectedPart, language]);

  // UI Translations
  const uiText = {
    ar: {
      title: "آيات",
      titleHighlight: "المتقين",
      subtitle: "استكشف صفات المتقين ومنهجهم في القرآن الكريم.",
      searchPlaceholder: "ابحث عن صفة، آية، أو معنى...",
      all: "الكل",
      part: "الجزء",
      resultsList: "قائمة الآيات",
      resultCount: "نتيجة",
      noResults: "لا توجد نتائج مطابقة",
      noResultsDesc: "حاول تغيير كلمات البحث أو الفلتر.",
      traitLabel: "الصفة الإيمانية",
      guidanceLabel: "التوجيه العملي",
      footer: "تم التصميم والتطوير لخدمة كتاب الله",
      headers: { id: "#", verse: "الآية والمصدر", type: "النوع", trait: "الصفة", guidance: "التوجيه" }
    },
    ku: {
      title: "ئایەتەکانی",
      titleHighlight: "تەقواداران",
      subtitle: "گەڕان بەدوای سیفەت و مەنھەجی تەقواداران لە قورئانی پیرۆزدا.",
      searchPlaceholder: "گەڕان بەدوای سیفەت، ئایەت، یان مانایەک...",
      all: "هەمووی",
      part: "بەشی",
      resultsList: "لیستی ئایەتەکان",
      resultCount: "ئەنجام",
      noResults: "هیچ ئەنجامێک نەدۆزرایەوە",
      noResultsDesc: "هەوڵ بدە وشەی گەڕانەکە یان فیلتەرەکە بگۆڕیت.",
      traitLabel: "سیفەتی ئیمانی",
      guidanceLabel: "ڕێنمایی کردەیی",
      footer: "دیزاین و پەرەپێدان بۆ خزمەتی کتێبی خوا",
      headers: { id: "#", verse: "ئایەت و سەرچاوە", type: "جۆر", trait: "سیفەت", guidance: "ڕێنمایی" }
    }
  };

  const t = uiText[language];

  const parts = [
    { id: 1, label: `${t.part} ١` },
    { id: 2, label: `${t.part} ٢` },
    { id: 3, label: `${t.part} ٣` },
    { id: 4, label: `${t.part} ٤` },
    { id: 5, label: `${t.part} ٥` },
  ];

  return (
    <div className="min-h-screen bg-paper pb-20 overflow-x-hidden selection:bg-gold-200 selection:text-royal-900" dir="rtl">
      
      {/* Hero Header */}
      <header className="bg-royal-900 text-white relative shadow-xl overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-royal-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-4 py-8 md:py-14 relative z-10">
          
          {/* Language Switcher */}
          <div className="absolute top-4 left-4 z-50">
            <div className="flex bg-white/10 backdrop-blur-md p-1 rounded-lg border border-white/20 shadow-lg">
               <button 
                 onClick={() => setLanguage('ar')}
                 className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${language === 'ar' ? 'bg-gold-500 text-royal-900 shadow-sm' : 'text-white hover:bg-white/10'}`}
               >
                 عربي
               </button>
               <button 
                 onClick={() => setLanguage('ku')}
                 className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${language === 'ku' ? 'bg-gold-500 text-royal-900 shadow-sm' : 'text-white hover:bg-white/10'}`}
               >
                 کوردی
               </button>
            </div>
          </div>

          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-5 mt-8 md:mt-4">
            <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm shadow-glow">
               <BookOpen className="w-8 h-8 md:w-10 md:h-10 text-gold-400" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white font-ui leading-tight">
              {t.title} <span className="text-gold-400">{t.titleHighlight}</span>
            </h1>
            
            <p className="text-royal-200 text-base md:text-xl font-light max-w-2xl leading-relaxed px-4">
              {t.subtitle}
            </p>

            {/* Controls Bar (Search + Toggles) */}
            <div className="w-full max-w-2xl mt-6 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow group w-full">
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-royal-400 group-focus-within:text-gold-500 transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  className="w-full py-4 pr-12 pl-6 rounded-xl bg-white text-royal-900 shadow-lg placeholder-royal-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50 transition-all text-base"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* View Toggle */}
              <div className="flex bg-royal-800 p-1 rounded-xl shadow-lg border border-royal-700 justify-center shrink-0">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3.5 md:p-3 rounded-lg transition-all duration-300 ${
                    viewMode === 'grid' 
                      ? 'bg-gold-500 text-white shadow-md' 
                      : 'text-royal-300 hover:text-white hover:bg-royal-700'
                  }`}
                  aria-label="Grid View"
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-3.5 md:p-3 rounded-lg transition-all duration-300 ${
                    viewMode === 'table' 
                      ? 'bg-gold-500 text-white shadow-md' 
                      : 'text-royal-300 hover:text-white hover:bg-royal-700'
                  }`}
                  aria-label="Table View"
                >
                  <TableIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 -mt-6 relative z-20">
        
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 overflow-x-auto pb-2 px-1 scrollbar-hide">
           <button
            onClick={() => setSelectedPart('all')}
            className={`px-5 py-2.5 md:py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm whitespace-nowrap ${
              selectedPart === 'all'
                ? 'bg-gold-500 text-white shadow-md ring-2 ring-gold-500 ring-offset-2 ring-offset-paper'
                : 'bg-white text-royal-600 hover:bg-royal-50 border border-royal-100'
            }`}
          >
            {t.all}
          </button>
          {parts.map(part => (
            <button
              key={part.id}
              onClick={() => setSelectedPart(part.id)}
              className={`px-4 py-2.5 md:py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-sm whitespace-nowrap ${
                selectedPart === part.id
                  ? 'bg-royal-700 text-white shadow-md ring-2 ring-royal-700 ring-offset-2 ring-offset-paper'
                  : 'bg-white text-royal-600 hover:bg-royal-50 border border-royal-100'
              }`}
            >
              {part.label}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex justify-between items-end mb-4 px-2 border-b border-royal-100 pb-2">
           <h2 className="text-xl font-bold text-royal-800 flex items-center gap-2">
             <Sparkles className="w-5 h-5 text-gold-500" />
             {t.resultsList}
           </h2>
           <span className="text-xs font-semibold text-royal-400 bg-royal-50 px-2 py-1 rounded-md">
              {filteredVerses.length} {t.resultCount}
           </span>
        </div>

        {/* --- VIEW MODE SWITCHING --- */}
        {viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {filteredVerses.map((verse) => (
              <div 
                key={verse.id} 
                className="bg-white rounded-2xl border border-slate-200/60 shadow-card hover:shadow-soft hover:border-gold-200 transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Grid Card Header */}
                <div className="px-4 py-3 md:px-6 md:py-4 flex justify-between items-center bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                   <div className="flex items-center gap-2 md:gap-3">
                     <span className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-royal-900 text-gold-400 text-xs md:text-sm font-bold shadow-sm">
                       {verse.id}
                     </span>
                     <span className="text-xs md:text-sm font-bold text-royal-700 bg-white border border-royal-100 px-2 py-0.5 md:px-3 md:py-1 rounded-full shadow-sm whitespace-nowrap">
                       {verse.source[language]}
                     </span>
                   </div>
                   <span className="text-[10px] md:text-xs font-semibold text-royal-500 flex items-center gap-1 bg-royal-50 px-2 py-1 rounded-md">
                      <Filter className="w-3 h-3" />
                      {verse.category[language]}
                   </span>
                </div>
                
                {/* Grid Card Body */}
                <div className="p-5 md:p-8 flex-grow flex items-center justify-center relative bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-50/50 to-white">
                  <Quote className="absolute top-3 right-3 md:top-4 md:right-4 w-5 h-5 md:w-6 md:h-6 text-gold-100 rotate-180" />
                  <QuranText text={verse.verseText} />
                  <Quote className="absolute bottom-3 left-3 md:bottom-4 md:left-4 w-5 h-5 md:w-6 md:h-6 text-gold-100" />
                </div>

                {/* Grid Card Footer */}
                <div className="bg-slate-50/50 p-4 md:p-5 space-y-3 border-t border-slate-100">
                  <div className="flex gap-3">
                    <div className="mt-0.5 min-w-[16px]"><Heart className="w-4 h-4 text-rose-500" /></div>
                    <div>
                      <h4 className="text-[10px] font-bold text-royal-400 uppercase tracking-wider mb-0.5">{t.traitLabel}</h4>
                      <p className="text-sm md:text-base font-medium text-royal-800 leading-relaxed">{verse.trait[language]}</p>
                    </div>
                  </div>
                  <div className="w-full h-px bg-slate-200/60"></div>
                  <div className="flex gap-3">
                    <div className="mt-0.5 min-w-[16px]"><Compass className="w-4 h-4 text-gold-600" /></div>
                    <div>
                      <h4 className="text-[10px] font-bold text-royal-400 uppercase tracking-wider mb-0.5">{t.guidanceLabel}</h4>
                      <p className="text-sm md:text-base text-royal-600 leading-relaxed italic">{verse.guidance[language]}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Table View */
          <div className="bg-white rounded-2xl shadow-card border border-royal-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] border-collapse">
                <thead className="bg-royal-900 text-white">
                  <tr>
                    <th className="py-4 px-4 text-right font-bold w-16">{t.headers.id}</th>
                    <th className="py-4 px-4 text-right font-bold w-1/3">{t.headers.verse}</th>
                    <th className="py-4 px-4 text-right font-bold w-1/6">{t.headers.type}</th>
                    <th className="py-4 px-4 text-right font-bold w-1/4">{t.headers.trait}</th>
                    <th className="py-4 px-4 text-right font-bold w-1/4">{t.headers.guidance}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-royal-100">
                  {filteredVerses.map((verse, index) => (
                    <tr 
                      key={verse.id} 
                      className={`hover:bg-gold-50/30 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
                    >
                      <td className="py-4 px-4 align-top">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-royal-100 text-royal-800 text-sm font-bold">
                          {verse.id}
                        </span>
                      </td>
                      <td className="py-4 px-4 align-top">
                         <div className="mb-2">
                           <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-royal-100 text-royal-700">
                             {verse.source[language]}
                           </span>
                         </div>
                         <div className="text-lg leading-relaxed">
                            <QuranText text={verse.verseText} />
                         </div>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-royal-600 bg-white border border-royal-200 px-2 py-1 rounded-md">
                          {verse.category[language]}
                        </span>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <p className="text-sm text-royal-900 leading-relaxed font-medium">{verse.trait[language]}</p>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <p className="text-sm text-royal-600 leading-relaxed italic">{verse.guidance[language]}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredVerses.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-3xl border border-dashed border-royal-200 mx-4">
            <div className="bg-royal-50 p-4 rounded-full mb-4">
              <BookMarked className="w-8 h-8 text-royal-300" />
            </div>
            <h3 className="text-lg font-bold text-royal-800 mb-1">{t.noResults}</h3>
            <p className="text-royal-500 text-sm">{t.noResultsDesc}</p>
          </div>
        )}

      </main>

      <footer className="mt-20 py-8 text-center border-t border-royal-100 bg-white">
        <p className="text-royal-400 text-sm px-4">
           {t.footer}
        </p>
      </footer>
    </div>
  );
};

export default App;