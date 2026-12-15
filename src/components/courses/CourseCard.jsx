import { Link } from "react-router-dom";
import { Star, Users, ArrowUpLeft, ArrowUpRight } from "lucide-react";

/**
 * CourseCard
 *
 * Renders a single course card. The entire card is a navigable link to
 * `/courses/:id` for accessibility — there are no nested interactive
 * elements inside it.
 *
 * Props:
 *   course    — a course object from FEATURED_COURSES (or any compatible shape)
 *   language  — "ar" | "en"
 *   isArabic  — boolean convenience derived from language
 */
export default function CourseCard({ course, language, isArabic }) {
  const title = course.title[language];
  const category = course.category[language];
  const level = course.level[language];

  return (
    <Link
      to={`/courses/${course.id}`}
      lang={language}
      className="
        group flex h-full flex-col overflow-hidden
        rounded-2xl border border-border bg-surface
        shadow-sm
        outline-none
        transition-all duration-300
        hover:-translate-y-1 hover:border-aqua
        hover:shadow-xl hover:shadow-primary/10
        focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
      "
      aria-label={title}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-light-blue">
        <img
          src={course.image}
          alt=""
          loading="lazy"
          className="
            h-full w-full object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        <span
          className="
            absolute start-3 top-3 rounded-full
            bg-badge-bg px-3 py-1.5
            text-xs font-semibold text-badge-text
          "
        >
          {category}
        </span>

        <span
          className="
            absolute end-3 top-3 rounded-full
            bg-white/90 px-3 py-1.5
            text-xs font-semibold text-navy
            backdrop-blur-md
          "
        >
          {level}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Rating */}
        <div className="flex items-center gap-1.5 text-sm">
          <Star size={15} className="fill-amber-400 text-amber-400" />

          <span className="font-bold text-text-primary">{course.rating}</span>

          <span className="text-text-secondary">
            ({course.reviews} {isArabic ? "تقييم" : "reviews"})
          </span>
        </div>

        {/* Title */}
        <h3
          className="
            mt-3 min-h-14 text-base font-semibold leading-7
            text-text-primary transition-colors
            group-hover:text-primary
          "
        >
          {title}
        </h3>

        {/* Instructor */}
        <p className="mt-2 text-sm text-text-secondary">
          {isArabic ? "المدرب:" : "Instructor:"}{" "}
          <span className="font-semibold text-text-primary">
            {course.instructor}
          </span>
        </p>

        {/* Students */}
        <div className="mt-3 flex items-center gap-2 text-sm text-text-secondary">
          <Users size={16} />

          <span>
            {course.students.toLocaleString(isArabic ? "ar" : "en")}{" "}
            {isArabic ? "طالب" : "students"}
          </span>
        </div>

        {/* Footer */}
        <div
          className="
            mt-auto flex flex-wrap items-center
            justify-between gap-3 border-t border-border pt-4
          "
        >
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary">
              ${course.price}
            </span>

            <del className="text-sm text-text-secondary">
              ${course.oldPrice}
            </del>
          </div>

          {/* Visually represented Details action — not an interactive element */}
          <span
            aria-hidden="true"
            className="
              inline-flex items-center gap-2
              rounded-lg bg-primary px-3 py-2
              text-sm font-semibold text-white
              transition-all duration-200
              group-hover:bg-navy
            "
          >
            {isArabic ? "التفاصيل" : "Details"}
            {isArabic ? <ArrowUpLeft size={16} /> : <ArrowUpRight size={16} />}
          </span>
        </div>
      </div>
    </Link>
  );
}
