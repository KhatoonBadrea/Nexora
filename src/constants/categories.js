
import {
  Code2,
  Palette,
  ChartNoAxesCombined,
  Megaphone,
  BrainCircuit,
  Languages,
  ShieldCheck,
  BookOpen,
} from "lucide-react";

import { COURSES } from "./courses";

const CATEGORY_PRESENTATION = {
  Programming: {
    icon: Code2,
    description: {
      ar: "حوّل أفكارك إلى تجارب رقمية وتعلّم بناء تطبيقات الويب.",
      en: "Turn ideas into digital experiences and learn to build for the web.",
    },
    accent: "blue",
  },
  Design: {
    icon: Palette,
    description: {
      ar: "تعلّم مبادئ التصميم وصمّم تجارب بصرية تتمحور حول المستخدم.",
      en: "Learn design principles and create thoughtful visual experiences.",
    },
    accent: "aqua",
  },
  "Data Analytics": {
    icon: ChartNoAxesCombined,
    description: {
      ar: "اكتشف الأنماط وحوّل البيانات إلى قرارات أكثر ذكاءً.",
      en: "Find patterns and turn information into smarter decisions.",
    },
    accent: "violet",
  },
  Marketing: {
    icon: Megaphone,
    description: {
      ar: "تعلّم بناء الحملات الرقمية والوصول إلى الجمهور المناسب.",
      en: "Learn to build digital campaigns and reach the right audience.",
    },
    accent: "orange",
  },
  "Artificial Intelligence": {
    icon: BrainCircuit,
    description: {
      ar: "استكشف الذكاء الاصطناعي وتعلّم كيف توظّف أدواته بذكاء.",
      en: "Explore AI and learn how to put intelligent tools to work.",
    },
    accent: "cyan",
  },
  "English Learning": {
    icon: Languages,
    description: {
      ar: "طوّر لغتك الإنجليزية ومهارات التواصل بثقة.",
      en: "Build your English skills and communicate with confidence.",
    },
    accent: "rose",
  },
 
};

// Extract categories from ALL courses, not featured courses.
const categoriesFromCourses = new Map();

const normalizeCategory = (category) => {
  if (
    ["Cybersecurity", "Cyber Security"].includes(category.en)
  ) {
    return {
      en: "Programming",
      ar: "البرمجة",
    };
  }

  return category;
};

COURSES.forEach((course) => {
  if (!course.category?.en) return;

  const category = normalizeCategory(course.category);
  const key = category.en;

  if (!categoriesFromCourses.has(key)) {
    categoriesFromCourses.set(key, category);
  }
});

const additionalCategories = [
  {
    key: "English Learning",
    label: {
      ar: "تعليم الإنجليزية",
      en: "English Learning",
    },
  },
];

export const CATEGORIES = [
  ...Array.from(categoriesFromCourses, ([key, label]) => ({
    key,
    label,
  })),
  ...additionalCategories.filter(
    ({ key }) => !categoriesFromCourses.has(key)
  ),
].map(({ key, label }) => {
  const presentation = CATEGORY_PRESENTATION[key] ?? {};

  return {
    key,
    label,
    icon: presentation.icon ?? BookOpen,
    description: presentation.description ?? {
      ar: "اكتشف مجموعة من الدورات المصممة لتطوير مهاراتك.",
      en: "Explore courses designed to help you grow your skills.",
    },
    accent: presentation.accent ?? "blue",
    eyebrow: {
      ar: "اكتشف المجال",
      en: "EXPLORE FIELD",
    },
  };
});
