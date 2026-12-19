import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowDownWideNarrow, BookOpen, Check, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import Container from "../components/common/Container/Container";
import CourseCard from "../components/courses/CourseCard";
import { COURSES } from "../constants/courses";
import { useLanguageStore } from "../stores/useLanguageStore";

const COPY = {
  ar: {
    eyebrow: "مساحتك لاكتشاف المعرفة", title: "اعثر على دورتك القادمة",
    description: "استكشف مسارات متنوعة، واختر الدورة التي تناسب أهدافك وتساعدك على التقدّم.",
    search: "ابحث عن دورة أو تقنية أو مدرّب...", all: "جميع الدورات", categories: "التصنيفات",
    level: "المستوى", sort: "الترتيب", results: "دورة", allLevels: "كل المستويات",
    beginner: "مبتدئ", intermediate: "متوسط", advanced: "متقدم",
    featuredOnly: "الدورات المميزة", clear: "مسح الفلاتر", noResults: "لا يوجد دورات مطابقة",
    noResultsDescription: "حاول تغيير كلمات البحث أو تعديل الفلاتر.", reset: "عرض جميع الدورات",
    featured: "الأكثر تميزاً", rating: "الأعلى تقييماً", priceLow: "السعر: من الأقل للأعلى",
    priceHigh: "السعر: من الأعلى للأقل", catalog: "",
  },
  en: {
    eyebrow: "YOUR SPACE TO DISCOVER", title: "Find your next course",
    description: "Explore diverse learning paths and choose a course that fits your goals.",
    search: "Search courses, technologies, or instructors...", all: "All courses", categories: "Categories",
    level: "Level", sort: "Sort by", results: "courses", allLevels: "All levels",
    beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced",
    featuredOnly: "Featured courses", clear: "Clear filters", noResults: "No courses found",
    noResultsDescription: "Try changing your search terms or adjusting the filters.",
    reset: "View all courses", featured: "Featured", rating: "Highest rated",
    priceLow: "Price: low to high", priceHigh: "Price: high to low", catalog: "NEXORA CATALOG",
  },
};

const CATEGORY_LABELS = {
  programming: { ar: "البرمجة", en: "Programming" },
  design: { ar: "التصميم", en: "Design" },
  "data-analytics": { ar: "تحليل البيانات", en: "Data Analytics" },
  marketing: { ar: "التسويق", en: "Marketing" },
  "artificial-intelligence": { ar: "الذكاء الاصطناعي", en: "Artificial Intelligence" },
  cybersecurity: { ar: "الأمن السيبراني", en: "Cybersecurity" },
  "english-learning": { ar: "تعليم الإنجليزية", en: "English Learning" },
};

function normalize(value) {
  return String(value ?? "").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

export default function CoursesPage() {
  const language = useLanguageStore((state) => state.language);
  const isArabic = language === "ar";
  const t = COPY[language] ?? COPY.ar;
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") ?? "";
  const selectedCategory = searchParams.get("category") ?? "";
  const selectedLevel = searchParams.get("level") ?? "";
  const sortBy = searchParams.get("sort") ?? "featured";
  const featuredOnly = searchParams.get("featured") === "true";

  const categories = useMemo(() => [...new Set(COURSES.map((course) => course.categoryKey))].map((key) => ({ key, label: CATEGORY_LABELS[key]?.[language] ?? key })), [language]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
    setSearchParams(next, { replace: true });
  };

  const filteredCourses = useMemo(() => {
    const term = normalize(searchTerm);
    const result = COURSES.filter((course) => {
      const searchable = [course.title?.ar, course.title?.en, course.description?.ar, course.description?.en, course.category?.ar, course.category?.en, course.instructor?.ar, course.instructor?.en, course.level?.ar, course.level?.en, course.technology].map(normalize).join(" ");
      const matchesSearch = !term || searchable.includes(term);
      const matchesCategory = !selectedCategory || course.categoryKey === selectedCategory;
      const matchesLevel = !selectedLevel || course.level?.en?.toLowerCase() === selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel && (!featuredOnly || course.isFeatured);
    });

    if (sortBy === "rating") result.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
    else if (sortBy === "price-low") result.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    else if (sortBy === "price-high") result.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    else result.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    return result;
  }, [searchTerm, selectedCategory, selectedLevel, sortBy, featuredOnly]);

  const hasActiveFilters = Boolean(searchTerm || selectedCategory || selectedLevel || featuredOnly || sortBy !== "featured");
  const clearFilters = () => setSearchParams({}, { replace: true });

  return (
    <MainLayout>
      <div lang={language} dir={isArabic ? "rtl" : "ltr"} className="relative isolate min-h-screen overflow-hidden bg-background pb-20 text-text-primary">
        {/* Blue ambient glow and abstract rings; intentionally no laptop or graduation-cap artwork. */}
        <div aria-hidden="true" className="pointer-events-none absolute -start-36 -top-28 -z-10 size-[28rem] rounded-full border-[3.5rem] border-primary/[0.035] bg-primary/[0.035]" />
        <div aria-hidden="true" className="pointer-events-none absolute -end-36 top-[28rem] -z-10 size-[30rem] rounded-full border-[3.5rem] border-aqua/[0.07] bg-aqua/[0.035]" />
        <div aria-hidden="true" className="pointer-events-none absolute start-[38%] top-32 -z-10 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute end-[12%] bottom-20 size-80 rounded-full bg-aqua/15 blur-3xl" />

        <section className="relative border-b border-white/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.58),rgba(230,240,255,0.40))] py-14 dark:border-white/5 dark:bg-[linear-gradient(135deg,rgba(16,30,51,0.45),rgba(20,38,65,0.35))] md:py-16">
          <Container>
            <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center text-center">
              <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/60 px-4 py-2 text-xs font-bold text-primary shadow-sm backdrop-blur-md dark:bg-white/5"><Sparkles size={14} />{t.eyebrow}</span>
              <h1 className="mx-auto mt-5 w-full text-center text-3xl font-extrabold leading-tight text-text-primary sm:text-4xl md:text-5xl">
                <span className="mx-auto block w-fit max-w-full text-center">{t.title}</span>
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-text-secondary md:text-base">{t.description}</p>
              <label className="mx-auto mt-8 flex min-h-14 w-full max-w-2xl items-center gap-3 rounded-2xl border border-white/80 bg-white/85 px-5 shadow-[0_12px_34px_rgba(47,104,190,0.12)] backdrop-blur-xl transition focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 dark:border-white/10 dark:bg-surface/85">
                <Search size={19} className="shrink-0 text-primary" />
                <input type="search" value={searchTerm} onChange={(event) => updateParams({ search: event.target.value })} placeholder={t.search} aria-label={t.search} className="min-w-0 flex-1 bg-transparent text-center text-sm text-text-primary outline-none placeholder:text-center placeholder:text-text-secondary" />
                {searchTerm && <button type="button" onClick={() => updateParams({ search: "" })} aria-label={isArabic ? "مسح البحث" : "Clear search"} className="rounded-full p-1.5 text-text-secondary transition hover:bg-surface-secondary hover:text-primary"><X size={15} /></button>}
              </label>
            </div>
          </Container>
        </section>

        <Container className="relative pt-9 md:pt-12">
          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] text-primary">{t.catalog}</p>
              <h2 className="mt-2 text-2xl font-extrabold text-text-primary md:text-3xl">{t.all}</h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-text-secondary"><BookOpen size={15} className="text-primary" /><span>{filteredCourses.length} {t.results}</span></p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface/85 px-3.5 text-text-secondary shadow-sm backdrop-blur"><ArrowDownWideNarrow size={16} /><span className="sr-only">{t.sort}</span><select value={sortBy} onChange={(event) => updateParams({ sort: event.target.value === "featured" ? "" : event.target.value })} aria-label={t.sort} className="max-w-[12rem] cursor-pointer bg-transparent text-sm font-semibold text-text-primary outline-none"><option value="featured">{t.featured}</option><option value="rating">{t.rating}</option><option value="price-low">{t.priceLow}</option><option value="price-high">{t.priceHigh}</option></select></label>
              <button type="button" aria-pressed={featuredOnly} onClick={() => updateParams({ featured: featuredOnly ? "" : "true" })} className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold transition ${featuredOnly ? "border-primary bg-primary text-white shadow-lg shadow-primary/20" : "border-border bg-surface/85 text-text-secondary hover:border-primary/40 hover:text-primary"}`}><Sparkles size={15} />{t.featuredOnly}</button>
            </div>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
            <section aria-label={t.all}>
              {filteredCourses.length ? (
                <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredCourses.map((course) => <CourseCard key={course.id} course={course} language={language} isArabic={isArabic} variant="catalog" />)}
                </div>
              ) : (
                <div className="flex min-h-[22rem] flex-col items-center justify-center rounded-3xl border border-dashed border-primary/25 bg-white/55 px-6 py-12 text-center shadow-[0_12px_35px_rgba(47,104,190,0.06)] backdrop-blur dark:bg-surface/50">
                  <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Search size={27} /></div>
                  <h3 className="text-xl font-extrabold text-text-primary">{t.noResults}</h3>
                  <p className="mt-2 max-w-md text-sm leading-7 text-text-secondary">{t.noResultsDescription}</p>
                  <button type="button" onClick={clearFilters} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-navy">{t.reset}</button>
                </div>
              )}
            </section>

            <aside className="order-first rounded-2xl border border-white/80 bg-white/75 p-5 shadow-[0_12px_32px_rgba(47,104,190,0.09)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/75 lg:sticky lg:top-24">
              <div className="mb-5 flex items-center gap-2"><SlidersHorizontal size={17} className="text-primary" /><h3 className="font-extrabold text-text-primary">{isArabic ? "تصفية النتائج" : "Filter results"}</h3></div>
              <div>
                <p className="mb-3 text-sm font-bold text-text-primary">{t.categories}</p>
                <div className="flex flex-wrap gap-2 lg:flex-col">
                  <button type="button" aria-pressed={!selectedCategory} onClick={() => updateParams({ category: "" })} className={`rounded-full px-3.5 py-2 text-xs font-bold transition lg:w-full lg:text-start ${!selectedCategory ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-surface-secondary text-text-secondary hover:text-primary"}`}>{t.all}</button>
                  {categories.map(({ key, label }) => <button key={key} type="button" aria-pressed={selectedCategory === key} onClick={() => updateParams({ category: selectedCategory === key ? "" : key })} className={`rounded-full px-3.5 py-2 text-xs font-bold transition lg:w-full lg:text-start ${selectedCategory === key ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-surface-secondary text-text-secondary hover:text-primary"}`}>{label}</button>)}
                </div>
              </div>
              <div className="my-5 border-t border-border" />
              <div>
                <p className="mb-3 text-sm font-bold text-text-primary">{t.level}</p>
                <div className="flex flex-wrap gap-2 lg:flex-col">
                  {[["", t.allLevels], ["beginner", t.beginner], ["intermediate", t.intermediate], ["advanced", t.advanced]].map(([value, label]) => {
                    const active = selectedLevel === value;
                    return <button key={value || "all"} type="button" aria-pressed={active} onClick={() => updateParams({ level: active ? "" : value })} className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition lg:w-full lg:justify-between ${active ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-surface-secondary text-text-secondary hover:text-primary"}`}>{label}{active && <Check size={13} />}</button>;
                  })}
                </div>
              </div>
              {hasActiveFilters && <><div className="my-5 border-t border-border" /><button type="button" onClick={clearFilters} className="inline-flex items-center gap-2 text-sm font-bold text-text-secondary transition hover:text-primary"><X size={15} />{t.clear}</button></>}
            </aside>
          </div>
        </Container>
      </div>
    </MainLayout>
  );
}
