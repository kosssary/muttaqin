import React, { useState, useMemo } from 'react';
import { VERSES } from './constants';
import { Language } from './types';
import { Search, Sparkles, Quote, LayoutGrid, Table as TableIcon, Moon, Sun, Flower2, GripHorizontal, Languages, BookOpen } from 'lucide-react';
import { BookReader } from './BookReader';

// Elegant Quran Text Component
const QuranText: React.FC<{ text: string }> = ({ text }) => {
  const regex = /((?:و?ل?ب?ف?)(?:المتقين|متقين|اتقوا|تتقون|تتقوا|يتق|اتقى|التقوى|أتقاكم|تقيا|يتقون)(?:\s|$|[^\u0621-\u064A]))/g;
  const parts = text.split(regex);

  return (
    <div className="relative w-full py-2">
      <p className="font-quran text-2xl md:text-3xl leading-[2.6] md:leading-[2.8] text-primary-900 text-center drop-shadow-sm" dir="rtl">
        {parts.map((part, i) => {
          if (regex.test(part)) {
            return (
              <span key={i} className="text-accent-600 font-bold relative inline-block mx-1">
                {part}
                {/* Subtle underline decoration */}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-accent-300 opacity-60"></span>
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </p>
    </div>
  );
};

const HomePage: React.FC<{ onOpenReader: () => void }> = ({ onOpenReader }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [language, setLanguage] = useState<Language>('ar');

  // Filter Logic (Removed Part filtering)
  const filteredVerses = useMemo(() => {
    return VERSES.filter((verse) => {
      const traitText = verse.trait[language];
      const guidanceText = verse.guidance[language];
      const categoryText = verse.category[language];
      const sourceText = verse.source[language];

      return (
        traitText.includes(searchTerm) || 
        guidanceText.includes(searchTerm) ||
        verse.verseText.includes(searchTerm) ||
        sourceText.includes(searchTerm) ||
        categoryText.includes(searchTerm)
      );
    });
  }, [searchTerm, language]);

  // UI Translations
  const uiText = {
    ar: {
      title: "منهج المتقين",
      subtitle: "تأملات في صفات المتقين في القرآن الكريم",
      searchPlaceholder: "ابحث عن آية أو صفة...",
      results: "آية مختارة",
      noResults: "لا توجد نتائج",
      source: "المصدر",
      trait: "الصفة",
      guidance: "العمل",
      readMore: "اقرأ المزيد",
      switchLang: "کوردی"
    },
    ku: {
      title: "مەنھەجی تەقواداران",
      subtitle: "تێڕامان لە سیفەتەکانی تەقواداران لە قورئانی پیرۆزدا",
      searchPlaceholder: "گەڕان بەدوای ئایەت یان سیفەت...",
      results: "ئایەتی هەڵبژێردراو",
      noResults: "هیچ ئەنجامێک نەدۆزرایەوە",
      source: "سەرچاوە",
      trait: "سیفەت",
      guidance: "کردەوە",
      readMore: "زیاتر بخوێنەوە",
      switchLang: "عربي"
    }
  };

  const t = uiText[language];

  return (
    <div className="min-h-screen bg-surface transition-colors duration-500 relative" dir="rtl">
      
      {/* Decorative Top Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-primary-800 via-accent-500 to-primary-800"></div>

      {/* Header Section */}
      <header className="relative pt-12 pb-16 px-4 md:px-8 text-center bg-white border-b border-stone-100">
        <div className="max-w-4xl mx-auto relative z-10">
          
          {/* Header Language Toggle */}
          <button 
            onClick={() => setLanguage(prev => prev === 'ar' ? 'ku' : 'ar')}
            className="absolute top-0 left-0 text-sm font-bold text-primary-900/60 hover:text-primary-900 transition-colors py-1 px-3 border border-stone-200 rounded-full hover:bg-stone-50"
          >
            {t.switchLang}
          </button>
          
          {/* Book Reader Button (New Feature) */}
          <button 
            onClick={onOpenReader}
            className="absolute top-0 right-0 flex items-center gap-2 text-sm font-bold text-accent-700 hover:text-accent-800 transition-colors py-1.5 px-3 bg-accent-50/50 hover:bg-accent-50 rounded-full border border-accent-200/50"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">الكتاب</span>
          </button>

          {/* Logo / Icon */}
          <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-50 text-accent-600 mb-6">
            <Flower2 strokeWidth={1.5} className="w-8 h-8" />
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-primary-900 tracking-tight mb-4 font-ui">
            {t.title}
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-lg mx-auto leading-relaxed">
            {t.subtitle}
          </p>

          {/* Search Bar - Floating */}
          <div className="mt-10 max-w-xl mx-auto relative group">
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-slate-400 group-focus-within:text-accent-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              className="w-full py-4 pr-12 pl-6 bg-surface border-2 border-stone-100 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-accent-300 focus:bg-white focus:shadow-lg transition-all duration-300 text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        {/* Background Pattern Hint */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-[0.03] pointer-events-none z-0">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
          </svg>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-6xl pb-24">
        
        {/* Controls Row */}
        <div className="flex justify-between items-center mb-8 px-2">
          <div className="flex items-center gap-2 text-primary-900/70">
            <Sparkles className="w-4 h-4 text-accent-500" />
            <span className="text-sm font-bold font-mono">{filteredVerses.length} {t.results}</span>
          </div>

          <div className="flex bg-white p-1 rounded-lg border border-stone-200 shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-primary-50 text-primary-700' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-md transition-all ${viewMode === 'table' ? 'bg-primary-50 text-primary-700' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <TableIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* View Content */}
        {filteredVerses.length > 0 ? (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredVerses.map((verse) => (
                  <div 
                    key={verse.id} 
                    className="group bg-white rounded-[2rem] p-6 md:p-8 shadow-elegant border border-transparent hover:border-accent-200 transition-all duration-500 flex flex-col relative overflow-hidden"
                  >
                    {/* Decorative Number */}
                    <div className="absolute top-0 right-0 p-6 opacity-10 font-quran text-8xl text-accent-200 select-none group-hover:opacity-20 transition-opacity">
                      {verse.id}
                    </div>

                    {/* Header: Source */}
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold tracking-wide">
                         {verse.source[language]}
                      </span>
                      <span className="text-xs text-slate-400 font-medium bg-stone-50 px-2 py-1 rounded">
                        {verse.category[language]}
                      </span>
                    </div>

                    {/* Quran Text */}
                    <div className="flex-grow flex items-center justify-center mb-8 relative z-10">
                       <QuranText text={verse.verseText} />
                    </div>

                    {/* Divider */}
                    <div className="w-12 h-0.5 bg-accent-200 mx-auto mb-8 rounded-full"></div>

                    {/* Insights Section */}
                    <div className="space-y-4 relative z-10">
                      
                      {/* Trait */}
                      <div className="bg-stone-50/50 rounded-xl p-4 border border-stone-100/50 hover:bg-stone-50 transition-colors">
                        <h4 className="flex items-center gap-2 text-xs font-bold text-accent-600 uppercase tracking-wider mb-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-accent-500"></div>
                           {t.trait}
                        </h4>
                        <p className="text-slate-700 text-sm md:text-base leading-relaxed font-medium">
                          {verse.trait[language]}
                        </p>
                      </div>

                      {/* Guidance */}
                      <div className="bg-primary-50/30 rounded-xl p-4 border border-primary-50/50 hover:bg-primary-50/50 transition-colors">
                        <h4 className="flex items-center gap-2 text-xs font-bold text-primary-600 uppercase tracking-wider mb-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-primary-500"></div>
                           {t.guidance}
                        </h4>
                        <p className="text-slate-600 text-sm md:text-base leading-relaxed italic">
                          {verse.guidance[language]}
                        </p>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Table View - Clean & Minimal */
              <div className="bg-white rounded-3xl shadow-elegant overflow-hidden border border-stone-100">
                <div className="overflow-x-auto">
                  <table className="w-full text-right">
                    <thead>
                      <tr className="bg-stone-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-stone-200">
                        <th className="py-5 px-6 font-medium w-16 text-center">#</th>
                        <th className="py-5 px-6 font-medium">{t.source}</th>
                        <th className="py-5 px-6 font-medium w-2/5">الآية</th>
                        <th className="py-5 px-6 font-medium w-1/4">{t.trait}</th>
                        <th className="py-5 px-6 font-medium w-1/4">{t.guidance}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {filteredVerses.map((verse) => (
                        <tr key={verse.id} className="hover:bg-primary-50/10 transition-colors group">
                          <td className="py-6 px-6 text-center text-slate-300 font-bold group-hover:text-primary-300">
                            {verse.id}
                          </td>
                          <td className="py-6 px-6 align-top">
                            <span className="text-sm font-bold text-primary-800 bg-primary-50 px-2 py-1 rounded">
                              {verse.source[language]}
                            </span>
                            <div className="mt-2 text-xs text-slate-400">
                              {verse.category[language]}
                            </div>
                          </td>
                          <td className="py-6 px-6 align-top">
                             <p className="font-quran text-xl leading-loose text-primary-900">
                               {verse.verseText}
                             </p>
                          </td>
                          <td className="py-6 px-6 align-top">
                            <p className="text-sm text-slate-700 leading-relaxed font-medium">
                              {verse.trait[language]}
                            </p>
                          </td>
                          <td className="py-6 px-6 align-top">
                            <p className="text-sm text-slate-600 leading-relaxed italic">
                              {verse.guidance[language]}
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-stone-400 mb-4">
               <GripHorizontal className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">{t.noResults}</h3>
            <p className="text-slate-400 max-w-xs mx-auto">
              جرب البحث عن كلمة مختلفة أو تأكد من الكتابة الصحيحة.
            </p>
          </div>
        )}

      </main>

      {/* Floating Language Switcher for Mobile */}
      <button
        onClick={() => setLanguage(prev => prev === 'ar' ? 'ku' : 'ar')}
        className="fixed bottom-6 left-6 z-50 p-4 bg-primary-900 text-white rounded-full shadow-2xl hover:bg-primary-800 hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-white/20"
        aria-label="Switch Language"
      >
        <Languages className="w-5 h-5" />
        <span className="font-bold text-sm">
          {language === 'ar' ? 'Kurdish' : 'عربي'}
        </span>
      </button>

      {/* Simple Footer */}
      <footer className="py-12 text-center text-slate-400 text-sm font-medium">
        <p>&copy; {new Date().getFullYear()} {t.title}</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'reader'>('home');

  if (view === 'reader') {
    return <BookReader onBack={() => setView('home')} />;
  }

  return <HomePage onOpenReader={() => setView('reader')} />;
};

export default App;