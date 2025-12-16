import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ArrowRight, List, ChevronLeft, Bookmark, ChevronDown, Book, BookOpen, Quote } from 'lucide-react';

interface BookReaderProps {
  onBack: () => void;
}

// --- Data Source ---
const BOOK_DATA = {
  "bookId": 1,
  // Official Title Updated
  "bookTitle": "المتقون: هويتهم، منهجهم، ودليل الوصول إليهم",
  "toc": [
    {
      "id": "intro",
      "title": "المقدمة: مدخل إلى منهج المتقين",
      "type": "single_link"
    },
    {
      "id": "part_1",
      "title": "الباب الأول: حقيقة التقوى (التأسيس النظري)",
      "type": "group",
      "chapters": [
        { "id": "p1_ch1", "title": "الفصل الأول: المفهوم العميق (لغةً واصطلاحاً)" },
        { "id": "p1_ch2", "title": "الفصل الثاني: سلم الصعود (المسلم، المؤمن، المتقي)" },
        { "id": "p1_ch3", "title": "الفصل الثالث: ممّ نتقي؟ (مراتب الوقاية)" },
        { "id": "p1_ch4", "title": "الفصل الرابع: شرط القبول (إنما يتقبل الله من المتقين)" }
      ]
    },
    {
      "id": "part_2",
      "title": "الباب الثاني: من هم المتقون؟ (الهوية القرآنية)",
      "type": "group",
      "chapters": [
        { "id": "p2_ch1", "title": "الفصل الأول: المتقي وعقيدته (البناء الداخلي)" },
        { "id": "p2_ch2", "title": "الفصل الثاني: المتقي في محرابه (البناء التعبدي)" },
        { "id": "p2_ch3", "title": "الفصل الثالث: المتقي مع الناس (التقوى الاجتماعية)" },
        { "id": "p2_ch4", "title": "الفصل الرابع: المتقي والمال (الاقتصاد الإسلامي)" },
        { "id": "p2_ch5", "title": "الفصل الخامس: المتقي مع نفسه (الطموح والتزكية)" }
      ]
    },
    {
      "id": "part_3",
      "title": "الباب الثالث: كيف أصبح تقياً؟ (المنهج العملي)",
      "type": "group",
      "chapters": [
        { "id": "p3_ch1", "title": "الفصل الأول: زاد الطريق (الوسائل المعينة)" },
        { "id": "p3_ch2", "title": "الفصل الثاني: عقبات وموانع في الطريق" },
        { "id": "p3_ch3", "title": "الفصل الثالث: البرنامج اليومي المقترح" }
      ]
    },
    {
      "id": "part_4",
      "title": "الباب الرابع: الجوائز والبشائر",
      "type": "group",
      "chapters": [
        { "id": "p4_ch1", "title": "الفصل الأول: بشائر الدنيا (الفرقان والمخرج)" },
        { "id": "p4_ch2", "title": "الفصل الثاني: ميراث الآخرة (الجنة والمعية)" }
      ]
    },
    {
      "id": "conclusion",
      "title": "الخاتمة والملاحق (مقياس التقوى)",
      "type": "single_link"
    }
  ]
};

export const BookReader: React.FC<BookReaderProps> = ({ onBack }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [fontSize, setFontSize] = useState(22);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // Navigation State - Initialized to null for empty state
  const [activeId, setActiveId] = useState<string | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['part_1']);

  // Helpers
  const toggleGroup = (id: string) => {
    setExpandedGroups(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const handleNavigate = (id: string) => {
    setActiveId(id);
    // On mobile, close sidebar after selection
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
    // Scroll to top of content
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // --- Logic for Next/Prev Buttons ---
  // Flatten the TOC to a simple list of navigable items
  const flatToc = useMemo(() => {
    const list: { id: string; title: string; groupId?: string }[] = [];
    BOOK_DATA.toc.forEach(item => {
      if (item.type === 'single_link') {
        list.push({ id: item.id, title: item.title });
      } else if (item.type === 'group' && item.chapters) {
        item.chapters.forEach(chap => {
          list.push({ id: chap.id, title: chap.title, groupId: item.id });
        });
      }
    });
    return list;
  }, []);

  const currentIndex = activeId ? flatToc.findIndex(item => item.id === activeId) : -1;
  const prevItem = currentIndex > 0 ? flatToc[currentIndex - 1] : null;
  const nextItem = currentIndex !== -1 && currentIndex < flatToc.length - 1 ? flatToc[currentIndex + 1] : null;

  const navigateSequential = (item: typeof flatToc[0]) => {
    handleNavigate(item.id);
    // Automatically expand the group if the item belongs to a closed group
    if (item.groupId && !expandedGroups.includes(item.groupId)) {
      setExpandedGroups(prev => [...prev, item.groupId!]);
    }
  };

  // Derived Active Content Title
  const activeContent = useMemo(() => {
    if (!activeId) return null;

    // 1. Check top level items
    const topLevel = BOOK_DATA.toc.find(item => item.id === activeId);
    if (topLevel) return { title: topLevel.title };

    // 2. Check nested chapters
    for (const group of BOOK_DATA.toc) {
      if (group.type === 'group' && group.chapters) {
        const chapter = group.chapters.find(ch => ch.id === activeId);
        if (chapter) return { title: chapter.title };
      }
    }
    return null;
  }, [activeId]);

  return (
    <div className="flex h-screen bg-[#faf9f6] text-slate-800 font-ui overflow-hidden" dir="rtl">
      
      {/* Sidebar (Table of Contents) */}
      <aside className={`
        fixed inset-y-0 right-0 z-40 w-80 bg-stone-50 border-l border-stone-200 
        transform transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-2xl md:shadow-none md:relative
        ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-stone-100 flex flex-col gap-2 bg-stone-100/50">
            <div className="flex justify-between items-start">
               <div className="flex items-center gap-2 text-accent-600 mb-1">
                 <List className="w-4 h-4" />
                 <span className="text-xs font-bold uppercase tracking-wider">فهرس المحتويات</span>
               </div>
               <button 
                onClick={() => setSidebarOpen(false)} 
                className="md:hidden p-1 text-slate-400 hover:text-slate-600 hover:bg-stone-200 rounded-full transition-colors"
               >
                <ArrowRight className="w-5 h-5" />
               </button>
            </div>
            {/* Updated Sidebar Title */}
            <h2 className="font-bold text-primary-900 text-lg leading-snug">
              {BOOK_DATA.bookTitle}
            </h2>
          </div>

          {/* Sidebar Content (Navigation List) */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-1">
             {BOOK_DATA.toc.map((item) => {
               if (item.type === 'single_link') {
                 // Level 1: Single Link (Intro/Conclusion)
                 const isActive = activeId === item.id;
                 return (
                   <button
                     key={item.id}
                     onClick={() => handleNavigate(item.id)}
                     className={`w-full text-right px-4 py-3 rounded-lg flex items-center gap-3 transition-all duration-200 font-bold text-sm
                       ${isActive 
                         ? 'bg-accent-50 text-accent-700 shadow-sm' 
                         : 'text-slate-600 hover:bg-stone-100 hover:text-primary-900'
                       }
                     `}
                   >
                     <Book className={`w-4 h-4 ${isActive ? 'fill-accent-200' : 'text-slate-400'}`} />
                     {item.title}
                   </button>
                 );
               } else {
                 // Level 1: Group (Accordion)
                 const isExpanded = expandedGroups.includes(item.id);
                 return (
                   <div key={item.id} className="mb-2">
                     <button
                       onClick={() => toggleGroup(item.id)}
                       className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between transition-colors duration-200 group
                         ${isExpanded ? 'bg-stone-100/50 text-primary-900' : 'text-slate-600 hover:bg-stone-100'}
                       `}
                     >
                       <div className="flex items-center gap-3 font-bold text-sm">
                         <List className="w-4 h-4 text-slate-400 group-hover:text-primary-500" />
                         {item.title}
                       </div>
                       <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                     </button>
                     
                     {/* Level 2: Chapters */}
                     <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                       <div className="pr-4 space-y-0.5 border-r-2 border-stone-100 mr-6">
                         {item.chapters?.map((chapter) => {
                           const isActive = activeId === chapter.id;
                           return (
                             <button
                               key={chapter.id}
                               onClick={() => handleNavigate(chapter.id)}
                               className={`w-full text-right px-4 py-2.5 rounded-md text-sm transition-all duration-200 flex items-center gap-2
                                 ${isActive 
                                   ? 'text-accent-700 bg-white shadow-sm font-bold translate-x-1' 
                                   : 'text-slate-500 hover:text-primary-800 hover:bg-stone-50'
                                 }
                               `}
                             >
                               {isActive && <div className="w-1.5 h-1.5 rounded-full bg-accent-500"></div>}
                               {chapter.title}
                             </button>
                           );
                         })}
                       </div>
                     </div>
                   </div>
                 );
               }
             })}
          </div>
        </div>
      </aside>

      {/* Main Reading Area */}
      <main className="flex-1 flex flex-col h-full relative min-w-0 bg-[#fcfcfa]">
        
        {/* Top Navigation Bar */}
        <header className="h-16 border-b border-stone-200/60 bg-white/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 z-30 sticky top-0">
          <div className="flex items-center gap-3 md:gap-4">
            <button 
              onClick={onBack}
              className="group flex items-center gap-2 text-slate-500 hover:text-primary-800 transition-all py-1.5 px-3 rounded-full hover:bg-primary-50"
            >
              <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="hidden md:inline font-bold text-sm">الرئيسية</span>
            </button>
            
            <div className="h-6 w-px bg-stone-200 mx-1 hidden md:block"></div>
            
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)} 
              className={`p-2 rounded-full transition-colors ${sidebarOpen ? 'text-accent-600 bg-accent-50' : 'text-slate-400 hover:text-slate-600 hover:bg-stone-100'}`}
              title="Toggle Sidebar"
            >
              <List className="w-5 h-5" />
            </button>
            
            {/* Main Header Title */}
            <h1 className="text-lg font-bold text-primary-900 truncate max-w-[150px] md:max-w-md">
              {activeContent ? activeContent.title : BOOK_DATA.bookTitle}
            </h1>
          </div>
          
          <div className="flex items-center gap-1 md:gap-2">
             <button 
               onClick={() => setFontSize(Math.max(18, fontSize - 2))}
               className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full font-serif font-bold text-sm transition-all"
               title="تصغير الخط"
             >
               A-
             </button>
             <button 
               onClick={() => setFontSize(Math.min(32, fontSize + 2))}
               className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full font-serif font-bold text-lg transition-all"
               title="تكبير الخط"
             >
               A+
             </button>
             <div className="h-5 w-px bg-stone-200 mx-1"></div>
             <button className="p-2 text-slate-400 hover:text-accent-600 hover:bg-accent-50 rounded-full transition-all">
               <Bookmark className="w-5 h-5" />
             </button>
          </div>
        </header>

        {/* Content Canvas */}
        <div ref={contentRef} className="flex-1 overflow-y-auto custom-scrollbar scroll-smooth">
          <div className="max-w-3xl mx-auto px-6 py-12 md:py-20 md:px-12">
            
            {activeContent ? (
              /* Page Design - Paper Effect */
              <div className="relative animate-fadeIn">
                
                {/* Decorative Header (Dynamic Title) */}
                <div className="text-center mb-16 relative">
                   <div className="inline-block relative">
                     {/* Decorative Header Title */}
                     <span className="relative z-10 text-accent-600 font-bold text-xs tracking-[0.2em] uppercase bg-[#fcfcfa] px-4">
                       {BOOK_DATA.bookTitle}
                     </span>
                     <div className="absolute top-1/2 left-0 w-full h-px bg-accent-200 -z-0"></div>
                   </div>
                   
                   {/* Main Title Update */}
                   <h1 className="mt-6 text-3xl md:text-5xl font-quran text-primary-900 leading-tight">
                     {activeContent.title}
                   </h1>
                   
                   <div className="mt-8 flex justify-center text-accent-300">
                      <DecorationIcon className="w-32 h-8" />
                   </div>
                </div>

                {/* Text Content */}
                <article 
                  className="font-quran text-slate-800 leading-[2.3] text-justify space-y-8 min-h-[200px]"
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {activeId === 'intro' ? (
                     <div className="space-y-8 animate-fadeIn">
                        <p className="text-center text-accent-600 font-bold text-xl">
                          بسم الله الرحمن الرحيم
                        </p>
                        
                        <p>
                          <span className="text-primary-800 font-bold">الحمد لله</span> الذي جعل التقوى خير زاد للسالكين، وجعلها الميزان الأوحد لكرامة البشر عنده فقال: ﴿إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾، والصلاة والسلام على من كان قرآراً يمشي على الأرض، إمام المتقين وسيد الورعين، نبينا محمد وعلى آله وصحبه أجمعين.
                        </p>
                        
                        <p>
                          أما بعد.. ففي خضم أمواج الحياة المتلاطمة، وتشتت السبل، وكثرة الفتن التي تدع الحليم حيران، يبحث الإنسان عن "بوصلة" تحميه من التيه، وعن "حصن" يأوي إليه من المخاطر. هنا يأتي النداء القرآني الخالد في أول صفحات المصحف ليرسم لنا طوق النجاة الوحيد: ﴿ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ﴾.
                        </p>
                        
                        <p>
                          إن "التقوى" ليست مجرد دمعة تذرف في المحراب، ولا هي اعتزال للحياة في صومعة؛ بل هي منهج حياة متكامل، ودستور للتعامل، وفن لإدارة النفس والمال والعلاقات.
                        </p>
                        
                        <p>
                          ولقد لخص أمير المؤمنين علي بن أبي طالب -رضي الله عنه- هذه الحقيقة الكبرى بكلمات نُحتت من نور، حينما سئل عن التقوى فقال:
                        </p>

                        {/* Styled Quote Block */}
                        <div className="relative my-12 p-8 md:p-12 bg-[#faf7f2] rounded-2xl shadow-sm border-r-4 border-accent-400 overflow-hidden">
                           {/* Background Decor */}
                           <Quote className="absolute top-0 right-0 text-accent-100 w-32 h-32 -mr-8 -mt-8 opacity-50 rotate-180" />
                           
                           <div className="relative z-10 flex flex-col items-center text-center">
                              <div className="mb-6 p-3 bg-white rounded-full shadow-sm">
                                 <Quote className="w-6 h-6 text-accent-500 fill-accent-500" />
                              </div>
                              
                              <p className="text-3xl md:text-5xl font-quote font-bold text-primary-900 leading-[1.8] md:leading-[2] mb-6 drop-shadow-sm">
                                "التقوى هي: الخوفُ من الجليل، والعملُ بالتنزيل، والقناعةُ بالقليل، والاستعدادُ ليومِ الرحيل."
                              </p>
                              
                              <div className="flex items-center gap-4 text-accent-700 font-ui text-sm font-bold tracking-widest uppercase">
                                 <span className="h-px w-12 bg-accent-300"></span>
                                 علي بن أبي طالب (رضي الله عنه)
                                 <span className="h-px w-12 bg-accent-300"></span>
                              </div>
                           </div>
                        </div>

                        <p>
                          انطلاقاً من هذه الكلمات النيِّرة، ومن خلال استقراء أكثر من خمسين موضعاً في كتاب الله، نضع بين يديك هذا الكتاب <span className="text-primary-800 font-bold">(المتقون: هويتهم ومنهجهم)</span>، ليكون الجزء الأول من "موسوعة المفاهيم القرآنية الكبرى".
                        </p>

                        <h3 className="text-2xl font-bold text-primary-800 mt-12 mb-4 flex items-center gap-3">
                          <span className="w-2 h-8 bg-accent-400 rounded-full inline-block"></span>
                          لماذا هذا الكتاب؟
                        </h3>
                        
                        <p>
                          لأننا لا نريد أن نقرأ عن التقوى فحسب، بل نريد أن نتحول إلى "متقين". في صفحات هذا الكتاب، سنغادر لغة التنظير الجاف، لننتقل إلى التطبيق العملي:
                        </p>
                        
                        <ul className="list-none space-y-4 pr-4 border-r-2 border-stone-200 mr-2">
                          <li className="flex items-start gap-3">
                            <div className="mt-2 w-2 h-2 bg-accent-500 rounded-full flex-shrink-0"></div>
                            <span>سنرى المتقي في بيته، وفي عمله، وفي تعامله مع خصومه.</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="mt-2 w-2 h-2 bg-accent-500 rounded-full flex-shrink-0"></div>
                            <span>سنكتشف كيف يكون المتقي صاحب طموح وقيادة ﴿وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا﴾.</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="mt-2 w-2 h-2 bg-accent-500 rounded-full flex-shrink-0"></div>
                            <span>وسنضع أيدينا على "مفاتيح" عملية، وجداول يومية، تُعيننا على تحقيق هذه المرتبة العالية.</span>
                          </li>
                        </ul>

                        <p className="font-bold text-lg text-primary-900 mt-8">
                          فها هي أبواب الجنة قد أُزْلِفَت للمتقين، وها هي الطريق قد اتضحت معالمها.. فهلُمَّ بنا نبدأ الرحلة.
                        </p>
                     </div>
                  ) : (
                    /* Placeholder for other chapters */
                    <div className="opacity-60 text-center py-20">
                      <p className="text-xl text-slate-400">محتوى هذا الفصل قيد الإعداد...</p>
                    </div>
                  )}
                </article>

                {/* Navigation Footer */}
                <div className="mt-20 flex justify-between items-center pt-8 border-t border-stone-200">
                  <button 
                    onClick={() => prevItem && navigateSequential(prevItem)}
                    disabled={!prevItem}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
                      ${prevItem 
                        ? 'text-stone-500 hover:text-primary-700 cursor-pointer' 
                        : 'text-stone-300 cursor-not-allowed'}
                    `}
                  >
                    <ChevronLeft className="w-5 h-5 rotate-180" />
                    <span className="font-ui font-bold text-sm">السابق</span>
                  </button>
                  
                  {/* Footer Title */}
                  <span className="text-stone-400 font-ui text-xs tracking-widest uppercase hidden md:inline-block">
                    {BOOK_DATA.bookTitle}
                  </span>

                  <button 
                    onClick={() => nextItem && navigateSequential(nextItem)}
                    disabled={!nextItem}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors group
                      ${nextItem 
                        ? 'text-primary-700 hover:text-primary-900 hover:bg-primary-50 cursor-pointer' 
                        : 'text-stone-300 cursor-not-allowed'}
                    `}
                  >
                    <span className="font-ui font-bold text-sm">التالي</span>
                    <ChevronLeft className={`w-5 h-5 ${nextItem ? 'group-hover:-translate-x-1 transition-transform' : ''}`} />
                  </button>
                </div>

              </div>
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center h-[60vh] animate-fadeIn">
                <div className="p-6 bg-accent-50 rounded-full mb-6">
                   <BookOpen className="w-12 h-12 text-accent-400" strokeWidth={1.5} />
                </div>
                <p className="text-xl font-ui text-slate-400 font-medium">
                  الرجاء اختيار فصل من القائمة للبدء بالقراءة
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const DecorationIcon = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 120 20" fill="none" stroke="currentColor" className={className} strokeWidth="1">
     <path d="M60 10 C 50 10 45 5 40 5 C 30 5 25 10 15 10 C 10 10 5 15 0 15" strokeOpacity="0.5" />
     <path d="M60 10 C 70 10 75 5 80 5 C 90 5 95 10 105 10 C 110 10 115 15 120 15" strokeOpacity="0.5" />
     <circle cx="60" cy="10" r="3" fill="currentColor" className="text-accent-500" />
   </svg>
);