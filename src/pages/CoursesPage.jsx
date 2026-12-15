import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  X,
  BookOpen,
  ArrowDownWideNarrow,
  Sparkles,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import Container from "../components/common/Container/Container";
import CourseCard from "../components/courses/CourseCard";
import { FEATURED_COURSES } from "../constants/featuredCourses";
import { useLanguageStore } from "../stores/useLanguageStore";

const SORT_OPTIONS = {
  ar: [
    { value: "featured", label: "الأكثر تميزاً" },
    { value: "rating", label: "الأعلى تقييماً" },
    { value: "price-low", label: "السعر: من الأقل للأعلى" },
    { value: "price-high", label: "السعر: من الأعلى للأقل" },
  ],
  en: [
    { value: "featured", label: "Featured" },
    { value: "rating", label: "Highest rated" },
    { value: "price-low", label: "Price: low to high" },
    { value: "price-high", label: "Price: high to low" },
  ],
};

const COPY = {
  ar: {
    eyebrow: "مساحتك لاكتشاف المعرفة",
    title: "اعثر على دورتك القادمة.",
    description:
      "تصفّح مسارات تعليمية متنوعة، واختر الدورة التي تناسب أهدافك وتساعدك على التقدّم.",
    search: "ابحث عن دورة، مهارة، أو مدرّب...",
    all: "جميع الدورات",
    results: "دورة متاحة",
    categories: "التصنيفات",
    sort: "ترتيب حسب",
    clear: "مسح الفلاتر",
    emptyTitle: "ما لقينا دورات مطابقة",
    emptyDescription: "جرّب تغيير كلمات البحث أو اختيار تصنيف مختلف.",
    reset: "عرض جميع الدورات",
    catalog: "استكشف المكتبة",
    countLabel: "دورات مختارة بعناية",
  },
  en: {
    eyebrow: "YOUR SPACE TO DISCOVER",
    title: "Find your next course.",
    description:
      "Explore diverse learning paths and choose a course that fits your goals and helps you move forward.",
    search: "Search courses, skills, or instructors...",
    all: "All courses",
    results: "courses available",
    categories: "Categories",
    sort: "Sort by",
    clear: "Clear filters",
    emptyTitle: "No courses found",
    emptyDescription:
      "Try changing your search terms or selecting a different category.",
    reset: "View all courses",
    catalog: "EXPLORE THE CATALOG",
    countLabel: "Carefully selected courses",
  },
};

function normalize(value) {
  return String(value ?? "")
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export default function CoursesPage() {
  const language = useLanguageStore((state) => state.language);
  const isArabic = language === "ar";
  const t = COPY[language] ?? COPY.ar;
  const [searchParams, setSearchParams] = useSearchParams();

  const searchTerm = searchParams.get("search") ?? "";
  const selectedCategory = searchParams.get("category") ?? "";
  const sortBy = searchParams.get("sort") ?? "featured";

  const categories = useMemo(() => {
    const unique = new Map();

    FEATURED_COURSES.forEach((course) => {
      const key = course.category?.en;
      if (key && !unique.has(key)) unique.set(key, course.category);
    });

    return Array.from(unique.entries()).map(([key, label]) => ({
      key,
      label: label?.[language] ?? label?.en ?? key,
      arabicLabel: label?.ar ?? key,
    }));
  }, [language]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });

    setSearchParams(next, { replace: true });
  };

  const filteredCourses = useMemo(() => {
    const term = normalize(searchTerm);
    const categoryTerm = normalize(selectedCategory);

    const result = FEATURED_COURSES.filter((course) => {
      const searchable = [
        course.title?.ar,
        course.title?.en,
        course.category?.ar,
        course.category?.en,
        course.instructor,
        course.level?.ar,
        course.level?.en,
      ]
        .map(normalize)
        .join(" ");

      const matchesSearch = !term || searchable.includes(term);
      const matchesCategory =
        !categoryTerm ||
        normalize(course.category?.en) === categoryTerm ||
        normalize(course.category?.ar) === categoryTerm;

      return matchesSearch && matchesCategory;
    });

    switch (sortBy) {
      case "rating":
        return result.sort((a, b) => b.rating - a.rating);
      case "price-low":
        return result.sort((a, b) => a.price - b.price);
      case "price-high":
        return result.sort((a, b) => b.price - a.price);
      default:
        return result;
    }
  }, [searchTerm, selectedCategory, sortBy]);

  const hasActiveFilters = Boolean(searchTerm || selectedCategory || sortBy !== "featured");

  const clearFilters = () => setSearchParams({}, { replace: true });

  return (
    <MainLayout>
      <div
        lang={language}
        dir={isArabic ? "rtl" : "ltr"}
        className="min-h-[calc(100vh-5rem)] bg-background pb-20 text-text-primary"
      >
        {/* Page introduction */}
        <section className="relative isolate overflow-hidden border-b border-border bg-[linear-gradient(135deg,#FFFFFF_0%,#F4F8FF_55%,#E6F0FF_100%)] py-16 dark:bg-[linear-gradient(135deg,#0B1425_0%,#101E33_58%,#142641_100%)] md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -start-24 -top-32 -z-10 size-80 rounded-full bg-aqua/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-24 bottom-[-9rem] -z-10 size-96 rounded-full bg-primary/10 blur-3xl"
          />

          <Container className="relative">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-bold tracking-wide text-primary">
                <Sparkles size={14} />
                {t.eyebrow}
              </span>

              <h1 className="mt-5 text-balance text-4xl font-extrabold leading-tight tracking-tight text-text-primary md:text-5xl lg:text-6xl">
                {t.title}
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-pretty text-sm leading-8 text-text-secondary md:text-base">
                {t.description}
              </p>

              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2 text-xs font-semibold text-text-secondary shadow-sm backdrop-blur">
                <BookOpen size={15} className="text-primary" />
                <span>{FEATURED_COURSES.length}</span>
                <span>{t.countLabel}</span>
              </div>
            </div>
          </Container>
        </section>

        {/* Catalog */}
        <Container className="pt-10 md:pt-14">
          <div className="mb-7 flex flex-col gap-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-primary">
                  {t.catalog}
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-text-primary md:text-3xl">
                  {t.all}
                </h2>
                <p className="mt-2 text-sm text-text-secondary">
                  {filteredCourses.length} {t.results}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:min-w-[27rem]">
                <label className="relative flex min-h-12 flex-1 items-center gap-3 rounded-xl border border-border bg-surface px-4 transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
                  <Search size={18} className="shrink-0 text-text-secondary" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) => updateParams({ search: event.target.value })}
                    placeholder={t.search}
                    aria-label={t.search}
                    className="min-w-0 flex-1 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-secondary"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => updateParams({ search: "" })}
                      aria-label={isArabic ? "مسح البحث" : "Clear search"}
                      className="rounded-full p-1 text-text-secondary transition hover:bg-surface-secondary hover:text-text-primary"
                    >
                      <X size={15} />
                    </button>
                  )}
                </label>

                <label className="flex min-h-12 items-center gap-2 rounded-xl border border-border bg-surface px-3.5 text-text-secondary focus-within:border-primary">
                  <ArrowDownWideNarrow size={17} />
                  <span className="sr-only">{t.sort}</span>
                  <select
                    value={sortBy}
                    onChange={(event) => updateParams({ sort: event.target.value === "featured" ? "" : event.target.value })}
                    className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm font-medium text-text-primary outline-none"
                    aria-label={t.sort}
                  >
                    {SORT_OPTIONS[language].map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Category filters */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-bold text-text-secondary">
                <SlidersHorizontal size={15} />
                {t.categories}
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
                <button
                  type="button"
                  onClick={() => updateParams({ category: "" })}
                  aria-pressed={!selectedCategory}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
                    !selectedCategory
                      ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                      : "border-border bg-surface text-text-secondary hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  {t.all}
                </button>

                {categories.map((category) => {
                  const active =
                    normalize(selectedCategory) === normalize(category.key) ||
                    normalize(selectedCategory) === normalize(category.arabicLabel);

                  return (
                    <button
                      key={category.key}
                      type="button"
                      onClick={() =>
                        updateParams({
                          category: active ? "" : category.key,
                        })
                      }
                      aria-pressed={active}
                      className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
                        active
                          ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                          : "border-border bg-surface text-text-secondary hover:border-primary/50 hover:text-primary"
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  language={language}
                  isArabic={isArabic}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[22rem] flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-surface/70 px-6 py-12 text-center">
              <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Search size={27} />
              </div>
              <h3 className="text-xl font-bold text-text-primary">
                {t.emptyTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-7 text-text-secondary">
                {t.emptyDescription}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-navy"
              >
                {t.reset}
              </button>
            </div>
          )}

          {hasActiveFilters && filteredCourses.length > 0 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-text-secondary transition hover:bg-surface-secondary hover:text-primary"
              >
                <X size={15} />
                {t.clear}
              </button>
            </div>
          )}
        </Container>
      </div>
    </MainLayout>
  );
}
