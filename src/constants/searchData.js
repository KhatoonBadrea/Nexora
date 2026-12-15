import { FEATURED_COURSES } from "./featuredCourses";

// Keep Navbar search and the Courses catalog connected to one source of truth.
export const MOCK_COURSES = FEATURED_COURSES;

export const POPULAR_SEARCHES = {
  ar: [
    "تطوير تطبيقات الويب",
    "تصميم واجهات وتجربة المستخدم",
    "تحليل البيانات",
    "التسويق الرقمي",
  ],
  en: [
    "Web Development",
    "UI/UX Design",
    "Data Analytics",
    "Digital Marketing",
  ],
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