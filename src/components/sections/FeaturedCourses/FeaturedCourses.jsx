import { ArrowUpLeft, ArrowUpRight, Sparkles } from "lucide-react";
import Button from "../../common/Button/Button";
import Container from "../../common/Container/Container";
import Carousel from "../../ui/Carousel/Carousel";
import CourseCard from "../../courses/CourseCard";
import CourseCardSkeleton from "../../ui/Skeleton/CourseCardSkeleton";
import { useLanguageStore } from "../../../stores/useLanguageStore";
import { FEATURED_COURSES } from "../../../constants/courses";

export default function FeaturedCourses({ isLoading = false }) {
  const language = useLanguageStore((state) => state.language);
  const isArabic = language === "ar";

  return (
    <section
      lang={language}
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate overflow-hidden border-y border-white/70 bg-[radial-gradient(ellipse_at_8%_18%,rgba(76,125,255,0.16),transparent_32%),radial-gradient(ellipse_at_92%_78%,rgba(133,206,209,0.20),transparent_34%),linear-gradient(135deg,#FFFFFF_0%,#F4F8FF_48%,#E6F0FF_100%)] py-16 md:py-24 dark:border-white/5 dark:bg-[radial-gradient(ellipse_at_8%_18%,rgba(76,125,255,0.22),transparent_32%),radial-gradient(ellipse_at_92%_78%,rgba(133,206,209,0.10),transparent_34%),linear-gradient(135deg,#0B1425_0%,#101E33_55%,#142641_100%)]"
    >
      {/* Blue ambient glow and abstract rings remain; no cap or laptop artwork. */}
      <div aria-hidden="true" className="pointer-events-none absolute -start-28 -top-24 size-80 rounded-full border-[34px] border-primary/[0.035] bg-primary/[0.035]" />
      <div aria-hidden="true" className="pointer-events-none absolute -end-24 -bottom-36 size-[26rem] rounded-full border-[42px] border-aqua/[0.08] bg-aqua/[0.04]" />
      <div aria-hidden="true" className="pointer-events-none absolute start-[42%] top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

      <Container className="relative flex flex-col items-center">
        <header className="mx-auto mb-9 flex w-full max-w-2xl flex-col items-center justify-center text-center md:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/65 px-4 py-2 text-xs font-bold text-primary shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5"><Sparkles size={14} />{isArabic ? "دورات مختارة بعناية" : "HANDPICKED COURSES"}</span>
          <h2 className="mt-5 w-full text-center text-[clamp(2rem,3.7vw,3.35rem)] font-extrabold leading-[1.25] text-text-primary">
            <span className="mx-auto block w-fit max-w-full text-center">{isArabic ? "اكتشف دوراتنا المميزة" : "Explore Our Featured Courses"}</span>
          </h2>
          <p className="mx-auto mt-4 w-full max-w-xl text-sm leading-7 text-text-secondary md:text-base">
            <span className="mx-auto block w-fit max-w-full text-center">{isArabic ? "مسارات مختارة بعناية لتبدأ تعلّم مهارات جديدة وتنتقل إلى خطوتك التالية." : "A curated selection of learning paths to help you build new skills and take your next step."}</span>
          </p>
        </header>

        <Carousel dir={isArabic ? "rtl" : "ltr"} ariaLabel={isArabic ? "الدورات المميزة" : "Featured courses"} previousLabel={isArabic ? "الدورة السابقة" : "Previous course"} nextLabel={isArabic ? "الدورة التالية" : "Next course"} itemClassName="w-[84%] sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] xl:w-[calc(25%-0.9375rem)]">
          {isLoading ? Array.from({ length: 4 }).map((_, index) => <CourseCardSkeleton key={`course-skeleton-${index}`} />) : FEATURED_COURSES.map((course) => <CourseCard key={course.id} course={course} language={language} isArabic={isArabic} variant="featured" />)}
        </Carousel>

        {!isLoading && <div className="mt-10 flex justify-center md:mt-14"><Button to="/courses" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-navy hover:shadow-xl hover:shadow-primary/25">{isArabic ? "استكشف جميع الدورات" : "Explore All Courses"}{isArabic ? <ArrowUpLeft size={18} /> : <ArrowUpRight size={18} />}</Button></div>}
      </Container>
    </section>
  );
}
