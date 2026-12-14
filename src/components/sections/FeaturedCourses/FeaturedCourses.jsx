import { Star, Users, ArrowUpLeft, ArrowUpRight } from "lucide-react";

import Button from "../../common/Button/Button";
import Container from "../../common/Container/Container";
import Carousel from "../../ui/Carousel/Carousel";
import CourseCardSkeleton from "../../ui/Skeleton/CourseCardSkeleton";

import { useLanguageStore } from "../../../stores/useLanguageStore";
import { FEATURED_COURSES } from "../../../constants/featuredCourses";

function CourseCard({ course, language, isArabic }) {
  const title = course.title[language];
  const category = course.category[language];
  const level = course.level[language];

  return (
    <article
      className="
        group flex h-full flex-col overflow-hidden
        rounded-2xl border border-border bg-surface
        shadow-sm transition-all duration-300
        hover:-translate-y-2 hover:border-aqua
        hover:shadow-xl hover:shadow-primary/10
      "
    >
      {/* Image */}
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-light-blue">
        <img
          src={course.image}
          alt={title}
          loading="lazy"
          className="
            h-full w-full object-cover
            transition-transform duration-500
            group-hover:scale-110
          "
        />

        <span
          className="
            absolute start-3 top-3 rounded-full
            bg-midnightblue px-3 py-1.5
            text-xs font-bold text-white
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
            mt-3 min-h-14 text-lg font-bold leading-relaxed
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
            <span className="text-xl font-extrabold text-primary">
              ${course.price}
            </span>

            <del className="text-sm text-text-secondary">
              ${course.oldPrice}
            </del>
          </div>

          <Button
            to={`/courses/${course.id}`}
            className="
              inline-flex items-center gap-2
              rounded-lg bg-primary px-3 py-2
              text-sm font-bold text-white
              transition-all duration-200
              hover:-translate-y-0.5 hover:bg-navy
            "
          >
            {isArabic ? "التفاصيل" : "Details"}

            {isArabic ? <ArrowUpLeft size={16} /> : <ArrowUpRight size={16} />}
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedCourses({ isLoading = false }) {
  const language = useLanguageStore((state) => state.language);

  const isArabic = language === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="
        relative isolate overflow-hidden
        bg-[linear-gradient(135deg,#FFFFFF_0%,#F4F8FF_48%,#E6F0FF_100%)]
        py-20 md:py-28
        dark:bg-[linear-gradient(135deg,#0B1425_0%,#101E33_55%,#142641_100%)]
      "
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -start-32 top-20
          h-72 w-72 rounded-full bg-aqua/15 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -end-32 bottom-0
          h-80 w-80 rounded-full bg-primary/10 blur-3xl
        "
      />

      <Container className="relative">
        {/* Heading */}
        <header className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
          <span
            className="
              inline-block rounded-full border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-bold tracking-wider text-primary
            "
          >
            {isArabic ? "دورات مختارة بعناية" : "HANDPICKED COURSES"}
          </span>

          <h2
            className="
              mt-5 flex w-full items-center justify-center
              text-center text-3xl font-extrabold leading-tight
              text-text-primary md:text-4xl lg:text-5xl
            "
          >
            {isArabic
              ? "اكتشف دوراتنا المميزة"
              : "Explore Our Featured Courses"}
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl text-sm leading-8
              text-text-secondary md:text-base
            "
          >
            {isArabic
              ? "ابدأ رحلتك التعليمية وطوّر مهاراتك مع مجموعة مختارة من أفضل دوراتنا."
              : "Start your learning journey and develop your skills with our carefully selected courses."}
          </p>
        </header>

        {/* Reusable Carousel */}
        <Carousel
          dir={isArabic ? "rtl" : "ltr"}
          ariaLabel={isArabic ? "الدورات المميزة" : "Featured courses"}
          previousLabel={isArabic ? "الدورة السابقة" : "Previous course"}
          nextLabel={isArabic ? "الدورة التالية" : "Next course"}
          itemClassName="
    w-[85%] sm:w-[48%] lg:w-[32%]
    xl:w-[calc((100%-3.75rem)/4)]
  "
        >
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <CourseCardSkeleton key={`skeleton-${index}`} />
              ))
            : FEATURED_COURSES.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  language={language}
                  isArabic={isArabic}
                />
              ))}
        </Carousel>

        {/* Explore All */}
        {!isLoading && (
          <div className="mt-12 flex justify-center md:mt-16">
            <Button
              to="/courses"
              className="
                inline-flex items-center justify-center gap-3
                rounded-xl bg-primary px-7 py-4
                text-sm font-bold text-white
                shadow-lg shadow-primary/20
                transition-all duration-300
                hover:-translate-y-1 hover:bg-navy
              "
            >
              {isArabic ? "استكشف جميع الدورات" : "Explore All Courses"}

              {isArabic ? (
                <ArrowUpLeft size={19} />
              ) : (
                <ArrowUpRight size={19} />
              )}
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
