import ui_ux from "../assets/images/ui_ux.png";
import blue from "../assets/images/blue.png";
export const FEATURED_COURSES = [
  {
    id: 1,
    title: {
      ar: "تطوير تطبيقات الويب",
      en: "Web Development",
    },
    category: { ar: "البرمجة", en: "Programming" },
    instructor: "Ahmed Khaled",
    rating: 4.9,
    reviews: 128,
    students: 1250,
    price: 49,
    oldPrice: 69,
    level: { ar: "متوسط", en: "Intermediate" },
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=85",
  },
  {
    id: 2,
    title: {
      ar: "تصميم واجهات وتجربة المستخدم",
      en: "UI/UX Design",
    },
    category: { ar: "التصميم", en: "Design" },
    instructor: "Sarah Ahmed",
    rating: 4.8,
    reviews: 96,
    students: 890,
    price: 39,
    oldPrice: 55,
    level: { ar: "مبتدئ", en: "Beginner" },
    image:ui_ux
  },
  {
    id: 3,
    title: {
      ar: "تحليل البيانات باستخدام Python",
      en: "Data Analysis with Python",
    },
    category: { ar: "تحليل البيانات", en: "Data Analytics" },
    instructor: "Omar Hassan",
    rating: 4.9,
    reviews: 154,
    students: 1430,
    price: 59,
    oldPrice: 79,
    level: { ar: "متقدم", en: "Advanced" },
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85",
  },
  {
    id: 4,
    title: {
      ar: "التسويق الرقمي وصناعة المحتوى",
      en: "Digital Marketing",
    },
    category: { ar: "التسويق", en: "Marketing" },
    instructor: "Lina Mustafa",
    rating: 4.7,
    reviews: 82,
    students: 760,
    price: 29,
    oldPrice: 45,
    level: { ar: "مبتدئ", en: "Beginner" },
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85",
  },
  {
    id: 5,
    title: {
      ar: "التسويق الرقمي وصناعة المحتوى",
      en: "Digital Marketing",
    },
    category: { ar: "التسويق", en: "Marketing" },
    instructor: "Lina Mustafa",
    rating: 4.7,
    reviews: 82,
    students: 760,
    price: 29,
    oldPrice: 45,
    level: { ar: "مبتدئ", en: "Beginner" },
    image:blue  },
];



// <h2
//             className="
//               mt-5 flex w-full items-center justify-center text-center
//               text-3xl font-extrabold leading-tight
//               text-text-primary md:text-4xl lg:text-5xl
//             "
//           >
//             {isArabic
//               ? "اكتشف دوراتنا المميزة"
//               : "Explore Our Featured Courses"}
//           </h2>