import { Link } from "react-router-dom";
import { ArrowUpLeft, ArrowUpRight, Clock3, Star, Users } from "lucide-react";
import CourseArtwork from "./CourseArtwork";

export default function CourseCard({ course, language = "ar", isArabic = language === "ar", variant = "catalog" }) {
  const title = course.title?.[language] ?? course.title?.en ?? "";
  const category = course.category?.[language] ?? course.category?.en ?? "";
  const level = course.level?.[language] ?? course.level?.en ?? "";
  const compact = variant === "catalog";
  const comingSoon = course.status === "coming-soon";

  return (
    <Link
      to={`/courses/${course.slug ?? course.id}`}
      lang={language}
      aria-label={title}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[1.35rem] border border-white/80 bg-white/85 shadow-[0_10px_28px_rgba(47,104,190,0.10)] outline-none backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_18px_38px_rgba(47,104,190,0.18)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:border-white/10 dark:bg-surface/90 dark:shadow-[0_12px_30px_rgba(0,0,0,0.18)] dark:hover:shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
    >
      <div className="relative">
        <CourseArtwork technology={course.technology} compact={compact} />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="inline-flex max-w-[75%] items-center rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-[0.6875rem] font-bold text-navy shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-surface/85 dark:text-text-primary">{category}</span>
          {variant === "featured" && course.isFeatured && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-2.5 py-1.5 text-[0.6875rem] font-bold text-white shadow-md shadow-primary/20"><Star size={11} fill="currentColor" />{isArabic ? "مميزة" : "Featured"}</span>
          )}
          {comingSoon && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-aqua/40 bg-white/85 px-2.5 py-1.5 text-[0.6875rem] font-bold text-primary shadow-sm dark:bg-surface/85"><Clock3 size={11} />{isArabic ? "قريباً" : "Coming soon"}</span>
          )}
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "p-4 sm:p-5" : "p-5 sm:p-6"}`}>
        <div className="mb-2 flex items-center justify-between gap-3">
          {level ? <span className="text-xs font-semibold text-text-secondary">{level}</span> : <span />}
          {course.rating != null && <span className="inline-flex items-center gap-1 text-xs font-bold text-text-primary"><Star size={14} className="fill-amber-400 text-amber-400" />{course.rating.toFixed(1)}{course.reviews != null && <span className="font-normal text-text-secondary">({course.reviews})</span>}</span>}
        </div>

        <h3 className={`font-extrabold leading-snug text-text-primary transition-colors group-hover:text-primary ${compact ? "min-h-[3.4rem] text-base" : "min-h-[3.7rem] text-lg"}`}>{title}</h3>
        {course.description?.[language] && <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-text-secondary">{course.description[language]}</p>}

        <div className="mt-4 flex min-h-7 items-center justify-between gap-3 text-xs text-text-secondary">
          {course.instructor ? <span className="min-w-0 truncate">{isArabic ? "المدرّب" : "Instructor"}: <span className="font-semibold text-text-primary">{course.instructor}</span></span> : <span>{isArabic ? "من Nexora" : "By Nexora"}</span>}
          {course.students != null && <span className="inline-flex shrink-0 items-center gap-1"><Users size={13} />{course.students.toLocaleString(isArabic ? "ar" : "en")}</span>}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
          <div className="flex items-baseline gap-2">
            {course.price != null ? <><span className="text-xl font-extrabold text-primary">${course.price}</span>{course.oldPrice != null && <del className="text-xs text-text-secondary">${course.oldPrice}</del>}</> : <span className="text-sm font-bold text-primary">{isArabic ? "قريباً" : "Coming soon"}</span>}
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-3.5 py-2 text-xs font-bold text-primary transition-all duration-200 group-hover:bg-primary group-hover:text-white">
            {isArabic ? "عرض التفاصيل" : "View details"}
            {isArabic ? <ArrowUpLeft size={15} /> : <ArrowUpRight size={15} />}
          </span>
        </div>
      </div>
    </Link>
  );
}
