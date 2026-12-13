
export const MOCK_COURSES = [
  {
    id: 1,
    title: {
      ar: "أساسيات تطوير الويب",
      en: "Web Development Fundamentals",
    },
    category: {
      ar: "تطوير الويب",
      en: "Web Development",
    },
    instructor: "Ahmed",
    level: {
      ar: "مبتدئ",
      en: "Beginner",
    },
  },
  {
    id: 2,
    title: {
      ar: "إتقان JavaScript",
      en: "Mastering JavaScript",
    },
    category: {
      ar: "برمجة",
      en: "Programming",
    },
    instructor: "Mohammed",
    level: {
      ar: "متوسط",
      en: "Intermediate",
    },
  },
  {
    id: 3,
    title: {
      ar: "تصميم واجهات المستخدم UI/UX",
      en: "UI/UX Design",
    },
    category: {
      ar: "التصميم",
      en: "Design",
    },
    instructor: "Sara",
    level: {
      ar: "مبتدئ",
      en: "Beginner",
    },
  },
  {
    id: 4,
    title: {
      ar: "تطوير تطبيقات React",
      en: "React Development",
    },
    category: {
      ar: "تطوير الواجهات",
      en: "Frontend Development",
    },
    instructor: "Omar",
    level: {
      ar: "متقدم",
      en: "Advanced",
    },
  },
  {
    id: 5,
    title: {
      ar: "قواعد بيانات SQL",
      en: "SQL Databases",
    },
    category: {
      ar: "قواعد البيانات",
      en: "Databases",
    },
    instructor: "Lina",
    level: {
      ar: "متوسط",
      en: "Intermediate",
    },
  },
];

export const POPULAR_SEARCHES = {
  ar: ["JavaScript", "React", "تصميم UI/UX", "تطوير الويب"],
  en: ["JavaScript", "React", "UI/UX Design", "Web Development"],
};

export const SEARCH_CONTENT = {
  ar: {
    placeholder: "ابحث عن دورة أو مهارة...",
    results: "نتائج البحث",
    popular: "دورات مقترحة",
    popularSearches: "عمليات بحث شائعة",
    noResults: "ما لقينا نتائج مطابقة لبحثك",
    tryAnother: "جرّب البحث بكلمات مختلفة",
    instructor: "المدرّب",
    level: "المستوى",
    viewAll: "عرض جميع النتائج",
    listening: "عم اسمعك...",
    startVoice: "البحث الصوتي",
    keyboardHint: "للبحث اضغط",
  },

  en: {
    placeholder: "Search for a course or skill...",
    results: "Search Results",
    popular: "Suggested Courses",
    popularSearches: "Popular Searches",
    noResults: "No matching results found",
    tryAnother: "Try searching with different keywords",
    instructor: "Instructor",
    level: "Level",
    viewAll: "View all results",
    listening: "Listening...",
    startVoice: "Voice Search",
    keyboardHint: "Press",
  },
};
