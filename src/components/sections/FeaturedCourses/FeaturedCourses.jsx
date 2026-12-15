import { ArrowUpLeft, ArrowUpRight } from "lucide-react";

import Button from "../../common/Button/Button";
import Container from "../../common/Container/Container";
import Carousel from "../../ui/Carousel/Carousel";
import CourseCard from "../../courses/CourseCard";
import CourseCardSkeleton from "../../ui/Skeleton/CourseCardSkeleton";

import { useLanguageStore } from "../../../stores/useLanguageStore";
import { FEATURED_COURSES } from "../../../constants/featuredCourses";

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
      {/* Decorative blobs */}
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

      <Container className="relative flex flex-col items-center">
        {/* ── Section header ──────────────────────────────────────── */}
        <header
          dir={isArabic ? "rtl" : "ltr"}
          style={{ textAlign: "center" }}
          className="mx-auto mb-10 flex w-full max-w-2xl flex-col items-center justify-center text-center md:mb-12"
        >
          {/* Badge — no letter-spacing in Arabic */}
          <span
            className={`
              inline-block rounded-full border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-bold text-primary
              ${isArabic ? "" : "tracking-wider"}
            `}
          >
            {isArabic ? "دورات مختارة بعناية" : "HANDPICKED COURSES"}
          </span>

          {/* Heading — plain block element, no flex */}
          <h2
            className="
              mt-5 w-full text-center text-3xl font-extrabold leading-tight
              text-text-primary md:text-4xl lg:text-5xl
            "
            style={{ textAlign: "center", direction: isArabic ? "rtl" : "ltr" }}
          >
            {isArabic
              ? "اكتشف دوراتنا المميزة"
              : "Explore Our Featured Courses"}
          </h2>

          <p
            className="
              mx-auto mt-4 w-full max-w-xl text-center text-sm leading-8
              text-text-secondary md:text-base
            "
            style={{ textAlign: "center", direction: isArabic ? "rtl" : "ltr" }}
          >
            {isArabic
              ? "ابدأ رحلتك التعليمية وطوّر مهاراتك مع مجموعة مختارة من أفضل دوراتنا."
              : "Start your learning journey and develop your skills with our carefully selected courses."}
          </p>
        </header>

        {/* ── Carousel ────────────────────────────────────────────── */}
        {/*
          Card widths (responsive, snap-aware):
            Mobile  (< 640px)   : ~85 vw — one card + visible next-card peek
            sm      (≥ 640px)   : calc(50% - 0.625rem) — two cards with gap-5
            lg      (≥ 1024px)  : calc(33.333% - 0.833rem) — three cards
            xl      (≥ 1280px)  : calc(25% - 0.9375rem) — four cards
          gap-5 = 1.25rem; for N cards per row the deducted gap share is
          ((N-1) * gap) / N per card, which the calc() values implement exactly.
        */}
        <Carousel
          dir={isArabic ? "rtl" : "ltr"}
          ariaLabel={isArabic ? "الدورات المميزة" : "Featured courses"}
          previousLabel={isArabic ? "الدورة السابقة" : "Previous course"}
          nextLabel={isArabic ? "الدورة التالية" : "Next course"}
          itemClassName="
            w-[85%]
            sm:w-[calc(50%-0.625rem)]
            lg:w-[calc(33.333%-0.834rem)]
            xl:w-[calc(25%-0.9375rem)]
          "
        >
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <CourseCardSkeleton key={`skeleton-${i}`} />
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

        {/* ── Explore All ─────────────────────────────────────────── */}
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
