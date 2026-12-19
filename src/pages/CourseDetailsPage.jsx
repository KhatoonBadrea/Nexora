import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, BookOpen,
  BookOpenCheck, Briefcase, Check, CheckCircle2, ChevronDown, Clock3,
  GraduationCap, PlayCircle, ShieldCheck, Sparkles, Star, Users, X,
} from "lucide-react";
import Container from "../components/common/Container/Container";
import CourseArtwork from "../components/courses/CourseArtwork";
import MainLayout from "../layouts/MainLayout";
import { COURSES } from "../constants/courses";
import { useLanguageStore } from "../stores/useLanguageStore";

const ENROLLMENT_STORAGE_KEY = "nexora-enrolled-courses";

const COPY = {
  ar: {
    back: "العودة إلى الدورات", breadcrumb: "تفاصيل الدورة",
    overview: "عن الدورة", outcomes: "ماذا ستتعلم؟", curriculum: "المنهج التدريبي",
    instructor: "مدرّب الدورة", level: "المستوى", students: "طالب",
    reviews: "تقييم", modules: "وحدات تعليمية", lessons: "دروس",
    price: "سعر الدورة", oldPrice: "السعر السابق", enroll: "سجّل في الدورة",
    enrolled: "أنت مسجّل في هذه الدورة", comingSoon: "التسجيل قريباً",
    unavailable: "هذه الدورة قيد الإعداد، وسيتم فتح التسجيل عند توفرها.",
    secure: "تجربة تسجيل تجريبية — لا يتم تحصيل أي مبلغ.",
    modalTitle: "تأكيد التسجيل", modalDescription: "هل تريد تأكيد تسجيلك في هذه الدورة؟",
    confirm: "تأكيد التسجيل", cancel: "ليس الآن", success: "تم تسجيلك بنجاح!",
    successDescription: "أصبحت هذه الدورة ضمن قائمة دوراتك المسجّلة على هذا الجهاز.",
    courseNotFound: "لم نعثر على هذه الدورة", notFoundDescription: "قد يكون الرابط غير صحيح أو أن الدورة لم تعد متاحة.",
    browse: "تصفّح جميع الدورات", noInstructor: "فريق Nexora التعليمي",
    teamBio: "يعمل فريق Nexora على إعداد محتوى تعليمي واضح ومتدرّج يساعدك على بناء مهاراتك خطوة بخطوة.",
    expertise: "مجالات التركيز", experience: "الخبرة المهنية", whatIncluded: "ماذا يتضمن المسار؟",
    selfPaced: "تعلّم بالوتيرة المناسبة لك", practical: "محتوى منظّم وتطبيقي",
    updated: "محتوى تعليمي منظّم", noRating: "سيُضاف التقييم بعد بدء الدورة",
    free: "مجاناً", module: "الوحدة", expand: "عرض الدروس", collapse: "إخفاء الدروس",
  },
  en: {
    back: "Back to courses", breadcrumb: "Course details",
    overview: "About this course", outcomes: "What you'll learn", curriculum: "Course curriculum",
    instructor: "Course instructor", level: "Level", students: "students",
    reviews: "reviews", modules: "modules", lessons: "lessons",
    price: "Course price", oldPrice: "Previous price", enroll: "Enroll now",
    enrolled: "You are enrolled", comingSoon: "Enrollment opening soon",
    unavailable: "This course is being prepared. Enrollment will open when it becomes available.",
    secure: "Demo enrollment experience — no payment will be processed.",
    modalTitle: "Confirm enrollment", modalDescription: "Would you like to confirm your enrollment in this course?",
    confirm: "Confirm enrollment", cancel: "Not now", success: "You're enrolled!",
    successDescription: "This course has been added to your enrolled courses on this device.",
    courseNotFound: "Course not found", notFoundDescription: "The link may be incorrect or this course is no longer available.",
    browse: "Browse all courses", noInstructor: "Nexora Learning Team",
    teamBio: "The Nexora learning team prepares clear, structured learning content to help you build skills step by step.",
    expertise: "Focus areas", experience: "Professional experience", whatIncluded: "What you'll get",
    selfPaced: "Learn at your own pace", practical: "Structured, practical content",
    updated: "Structured learning content", noRating: "Ratings will appear when the course launches",
    free: "Free", module: "Module", expand: "Show lessons", collapse: "Hide lessons",
  },
};

function getStoredEnrollments() {
  try {
    const stored = window.localStorage.getItem(ENROLLMENT_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function CourseNotFound({ language, t }) {
  const isArabic = language === "ar";
  return (
    <MainLayout>
      <section lang={language} dir={isArabic ? "rtl" : "ltr"} className="relative isolate min-h-[75vh] overflow-hidden bg-[radial-gradient(ellipse_at_12%_18%,rgba(76,125,255,0.15),transparent_34%),radial-gradient(ellipse_at_88%_82%,rgba(133,206,209,0.17),transparent_32%)] py-24">
        <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <div className="flex size-20 items-center justify-center rounded-3xl border border-primary/15 bg-surface text-primary shadow-xl shadow-primary/10"><BookOpen size={34} /></div>
          <h1 className="mt-7 text-3xl font-extrabold text-text-primary">{t.courseNotFound}</h1>
          <p className="mt-3 max-w-md text-sm leading-7 text-text-secondary">{t.notFoundDescription}</p>
          <Link to="/courses" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-navy">{t.browse}{isArabic ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}</Link>
        </Container>
      </section>
    </MainLayout>
  );
}

export default function CourseDetailsPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const language = useLanguageStore((state) => state.language);
  const isArabic = language === "ar";
  const t = COPY[language] ?? COPY.ar;
  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [openModule, setOpenModule] = useState(0);

  useEffect(() => {
    const foundCourse = COURSES.find(
      (item) => String(item.id) === String(courseId) || item.slug === courseId
    );
    setCourse(foundCourse ?? null);
    setOpenModule(0);

    if (foundCourse) {
      const enrolledIds = getStoredEnrollments();
      setIsEnrolled(enrolledIds.includes(foundCourse.slug));
    } else {
      setIsEnrolled(false);
    }
  }, [courseId]);

  useEffect(() => {
    if (!isEnrollModalOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsEnrollModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isEnrollModalOpen]);

  const stats = useMemo(() => {
    if (!course) return null;
    const lessonCount = (course.curriculum ?? []).reduce(
      (total, module) => total + (module.lessons?.[language]?.length ?? 0), 0
    );
    return { moduleCount: course.curriculum?.length ?? 0, lessonCount };
  }, [course, language]);

  const confirmEnrollment = () => {
    if (!course || course.status !== "available") return;
    const enrolledIds = getStoredEnrollments();
    if (!enrolledIds.includes(course.slug)) {
      window.localStorage.setItem(
        ENROLLMENT_STORAGE_KEY,
        JSON.stringify([...enrolledIds, course.slug])
      );
    }
    setIsEnrolled(true);
    setIsEnrollModalOpen(false);
    setShowSuccess(true);
  };

  if (!course) return <CourseNotFound language={language} t={t} />;

  const title = course.title?.[language] ?? course.title?.en ?? "";
  const category = course.category?.[language] ?? course.category?.en ?? "";
  const description = course.longDescription?.[language] ?? course.description?.[language] ?? "";
  const outcomes = course.outcomes?.[language] ?? [];
  const curriculum = course.curriculum ?? [];
  const instructorName =
    typeof course.instructor === "string"
      ? course.instructor
      : course.instructor?.[language] ?? course.instructor?.en ?? t.noInstructor;
  const instructorProfile = course.instructorProfile;
  const instructorBio = instructorProfile?.bio?.[language] ?? t.teamBio;
  const instructorRole = instructorProfile?.role?.[language] ?? t.instructor;
  const instructorExperience = instructorProfile?.experience?.[language] ?? [];
  const expertise = instructorProfile?.expertise?.[language] ?? (
    isArabic ? ["تصميم المحتوى التعليمي", "التعلّم التطبيقي"] : ["Learning content design", "Practical learning"]
  );
  const isComingSoon = course.status === "coming-soon";

  return (
    <MainLayout>
      <div lang={language} dir={isArabic ? "rtl" : "ltr"} className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_7%_9%,rgba(76,125,255,0.14),transparent_31%),radial-gradient(ellipse_at_94%_36%,rgba(133,206,209,0.17),transparent_34%),linear-gradient(180deg,#F7FAFF_0%,#F4F6FA_42%,#FFFFFF_100%)] dark:bg-[radial-gradient(ellipse_at_7%_9%,rgba(76,125,255,0.20),transparent_31%),radial-gradient(ellipse_at_94%_36%,rgba(133,206,209,0.09),transparent_34%),linear-gradient(180deg,#0B1425_0%,#101E33_48%,#0B1425_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute -start-28 top-52 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -end-24 top-[42rem] size-80 rounded-full bg-aqua/15 blur-3xl" />

        <Container className="relative z-10 pb-20 pt-10 md:pb-28 md:pt-14">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => navigate("/courses")} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface/75 px-4 py-2 text-sm font-semibold text-text-secondary shadow-sm backdrop-blur transition hover:border-primary/30 hover:text-primary">
              {isArabic ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}{t.back}
            </button>
            <div className="flex items-center gap-2 text-xs font-semibold text-text-secondary"><Link to="/" className="transition hover:text-primary">{isArabic ? "الرئيسية" : "Home"}</Link><span>/</span><Link to="/courses" className="transition hover:text-primary">{isArabic ? "الدورات" : "Courses"}</Link><span>/</span><span className="text-primary">{t.breadcrumb}</span></div>
          </div>

          <section className="grid items-center gap-7 overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-[0_22px_60px_rgba(47,104,190,0.10)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/65 dark:shadow-[0_22px_60px_rgba(0,0,0,0.18)] md:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)] md:gap-10 md:p-7 lg:p-9">
            <div className="order-2 min-w-0 py-2 md:order-1 md:py-5">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-primary/15 bg-primary/5 px-3.5 py-1.5 text-xs font-bold text-primary">{category}</span>
                {course.isFeatured && <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary"><Sparkles size={13} />{isArabic ? "دورة مميزة" : "Featured course"}</span>}
                {isComingSoon && <span className="rounded-full border border-aqua/40 bg-aqua/10 px-3 py-1.5 text-xs font-bold text-text-primary">{t.comingSoon}</span>}
              </div>
              <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.25] tracking-tight text-text-primary md:text-4xl lg:text-[2.75rem]">{title}</h1>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-text-secondary md:text-base">{description}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-text-secondary">
                {course.rating != null ? <span className="inline-flex items-center gap-1.5 font-bold text-text-primary"><Star size={16} className="fill-amber-400 text-amber-400" />{course.rating.toFixed(1)}<span className="font-normal text-text-secondary">({course.reviews} {t.reviews})</span></span> : <span className="inline-flex items-center gap-1.5"><Star size={16} className="text-amber-400" />{t.noRating}</span>}
                {course.students != null && <span className="inline-flex items-center gap-1.5"><Users size={16} />{course.students.toLocaleString(isArabic ? "ar" : "en")} {t.students}</span>}
                <span className="inline-flex items-center gap-1.5"><GraduationCap size={17} />{course.level?.[language]}</span>
              </div>
            </div>

            <div className="order-1 min-w-0 md:order-2">
              <div className="relative overflow-hidden rounded-[1.6rem] border border-white/80 bg-surface shadow-[0_18px_45px_rgba(47,104,190,0.14)] dark:border-white/10">
                <CourseArtwork technology={course.technology} />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                  <span className="rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-bold text-navy shadow-sm backdrop-blur dark:border-white/10 dark:bg-surface/85 dark:text-text-primary">{course.technology?.toUpperCase()}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-semibold text-text-secondary shadow-sm backdrop-blur dark:border-white/10 dark:bg-surface/85"><BookOpenCheck size={14} />{stats.moduleCount} {t.modules}</span>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-8 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-9">
            <div className="min-w-0 space-y-7">
              <section className="rounded-[1.6rem] border border-white/80 bg-white/75 p-6 shadow-[0_14px_40px_rgba(47,104,190,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/75 md:p-8">
                <div className="mb-5 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><BookOpen size={19} /></span><h2 className="text-xl font-extrabold text-text-primary">{t.overview}</h2></div>
                <p className="text-sm leading-8 text-text-secondary md:text-base">{description}</p>
              </section>

              <section className="rounded-[1.6rem] border border-white/80 bg-white/75 p-6 shadow-[0_14px_40px_rgba(47,104,190,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/75 md:p-8">
                <div className="mb-6 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-aqua/20 text-teal-700 dark:text-aqua"><CheckCircle2 size={20} /></span><h2 className="text-xl font-extrabold text-text-primary">{t.outcomes}</h2></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {outcomes.map((item, index) => <div key={item} className="flex items-start gap-3 rounded-xl bg-background/80 p-4 dark:bg-surface-secondary/70"><span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Check size={14} strokeWidth={2.5} /></span><p className="text-sm leading-7 text-text-primary">{item}</p></div>)}
                </div>
              </section>

              <section className="rounded-[1.6rem] border border-white/80 bg-white/75 p-6 shadow-[0_14px_40px_rgba(47,104,190,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/75 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><BookOpenCheck size={20} /></span><h2 className="text-xl font-extrabold text-text-primary">{t.curriculum}</h2></div>
                  <span className="rounded-full bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary">{stats.moduleCount} {t.modules} · {stats.lessonCount} {t.lessons}</span>
                </div>
                <div className="space-y-3">
                  {curriculum.map((module, index) => {
                    const isOpen = openModule === index;
                    const moduleTitle = module.title?.[language] ?? module.title?.en ?? "";
                    const lessons = module.lessons?.[language] ?? module.lessons?.en ?? [];
                    return (
                      <div key={`${course.slug}-module-${index}`} className="overflow-hidden rounded-2xl border border-border/80 bg-surface/70">
                        <button type="button" aria-expanded={isOpen} onClick={() => setOpenModule(isOpen ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-4 text-start transition hover:bg-primary/[0.035] md:p-5">
                          <span className="flex min-w-0 items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xs font-extrabold text-primary">{String(index + 1).padStart(2, "0")}</span><span className="min-w-0"><span className="block font-bold text-text-primary">{moduleTitle}</span><span className="mt-1 block text-xs text-text-secondary">{lessons.length} {t.lessons}</span></span></span>
                          <ChevronDown size={18} className={`shrink-0 text-text-secondary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        {isOpen && <ul className="space-y-2 border-t border-border/70 px-4 py-4 md:px-5">{lessons.map((lesson, lessonIndex) => <li key={lesson} className="flex items-start gap-3 py-1.5 text-sm text-text-secondary"><PlayCircle size={16} className="mt-0.5 shrink-0 text-primary/70" /><span className="flex-1 leading-6">{lesson}</span><span className="text-xs tabular-nums text-text-secondary/70">{String(lessonIndex + 1).padStart(2, "0")}</span></li>)}</ul>}
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-[1.6rem] border border-white/80 bg-white/75 p-6 shadow-[0_14px_40px_rgba(47,104,190,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/75 md:p-8">
                <div className="mb-5 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-aqua/20 text-teal-700 dark:text-aqua"><GraduationCap size={20} /></span><h2 className="text-xl font-extrabold text-text-primary">{t.instructor}</h2></div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-navy text-xl font-extrabold text-white shadow-lg shadow-primary/20">{instructorName.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-extrabold text-text-primary">{instructorName}</h3>
                    <p className="mt-1 text-sm font-semibold text-primary">{instructorRole}</p>
                    <p className="mt-3 text-sm leading-7 text-text-secondary">{instructorBio}</p>
                    {instructorExperience.length > 0 && (
                      <div className="mt-4">
                        <p className="mb-2 text-xs font-bold text-text-primary">{t.experience}</p>
                        <ul className="space-y-2.5">
                          {instructorExperience.map((item) => (
                            <li
                              key={item}
                              dir="ltr"
                              className={`flex items-start gap-2.5 text-sm leading-7 text-text-secondary ${isArabic ? "flex-row-reverse" : ""}`}
                            >
                              <Briefcase size={15} className="mt-1.5 shrink-0 text-primary" />
                              <span className={`min-w-0 flex-1 ${isArabic ? "text-right" : "text-left"}`}>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="mt-4"><p className="mb-2 text-xs font-bold text-text-primary">{t.expertise}</p><div className="flex flex-wrap gap-2">{expertise.map((skill) => <span key={skill} className="rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-semibold text-text-secondary dark:bg-surface-secondary">{skill}</span>)}</div></div>
                  </div>
                </div>
              </section>
            </div>

            <aside className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[1.6rem] border border-white/80 bg-white/85 shadow-[0_18px_48px_rgba(47,104,190,0.13)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/90 dark:shadow-[0_18px_48px_rgba(0,0,0,0.2)]">
                <div className="border-b border-border/70 bg-gradient-to-br from-primary/[0.08] via-transparent to-aqua/[0.12] p-6">
                  <p className="text-xs font-bold text-text-secondary">{t.price}</p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-2">
                    {course.price != null ? <><span className="text-4xl font-extrabold tracking-tight text-primary">${course.price}</span>{course.oldPrice != null && <del className="text-sm text-text-secondary">${course.oldPrice}</del>}</> : <span className="text-2xl font-extrabold text-primary">{isComingSoon ? t.comingSoon : t.free}</span>}
                  </div>
                  {course.rating != null && <div className="mt-4 flex items-center gap-2 text-sm"><Star size={15} className="fill-amber-400 text-amber-400" /><strong className="text-text-primary">{course.rating.toFixed(1)}</strong><span className="text-text-secondary">({course.reviews} {t.reviews})</span></div>}
                </div>
                <div className="space-y-4 p-6">
                  <button type="button" disabled={isComingSoon || isEnrolled} onClick={() => setIsEnrollModalOpen(true)} className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold text-white shadow-lg transition ${isEnrolled ? "cursor-default bg-emerald-600 shadow-emerald-600/15" : isComingSoon ? "cursor-not-allowed bg-slate-400 shadow-none" : "bg-primary shadow-primary/20 hover:-translate-y-0.5 hover:bg-navy hover:shadow-primary/30"}`}>
                    {isEnrolled ? <><CheckCircle2 size={17} />{t.enrolled}</> : isComingSoon ? t.comingSoon : <>{t.enroll}{isArabic ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}</>}
                  </button>
                  {isComingSoon && <p className="text-center text-xs leading-6 text-text-secondary">{t.unavailable}</p>}
                  {showSuccess && <div role="status" className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-center"><p className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300">{t.success}</p><p className="mt-1 text-xs leading-5 text-text-secondary">{t.successDescription}</p></div>}
                  <div className="space-y-3 border-t border-border/70 pt-4">
                    <div className="flex items-center gap-3 text-sm text-text-secondary"><Clock3 size={17} className="text-primary" />{t.selfPaced}</div>
                    <div className="flex items-center gap-3 text-sm text-text-secondary"><ShieldCheck size={17} className="text-primary" />{t.practical}</div>
                    <div className="flex items-center gap-3 text-sm text-text-secondary"><BookOpenCheck size={17} className="text-primary" />{stats.moduleCount} {t.modules} · {stats.lessonCount} {t.lessons}</div>
                  </div>
                  <p className="text-center text-[0.6875rem] leading-5 text-text-secondary">{t.secure}</p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </div>

      {isEnrollModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsEnrollModalOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="enrollment-dialog-title" className="w-full max-w-md rounded-3xl border border-white/70 bg-surface p-6 shadow-2xl shadow-navy/25 dark:border-white/10 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><GraduationCap size={23} /></div>
              <button type="button" onClick={() => setIsEnrollModalOpen(false)} aria-label={isArabic ? "إغلاق" : "Close"} className="flex size-9 items-center justify-center rounded-full text-text-secondary transition hover:bg-background hover:text-text-primary"><X size={18} /></button>
            </div>
            <h2 id="enrollment-dialog-title" className="mt-5 text-xl font-extrabold text-text-primary">{t.modalTitle}</h2>
            <p className="mt-2 text-sm leading-7 text-text-secondary">{t.modalDescription}</p>
            <div className="mt-4 rounded-xl bg-background p-4 dark:bg-surface-secondary"><p className="font-bold text-text-primary">{title}</p><p className="mt-1 text-sm text-primary">{course.price != null ? `$${course.price}` : t.free}</p></div>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button type="button" onClick={() => setIsEnrollModalOpen(false)} className="min-h-11 flex-1 rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-text-secondary transition hover:bg-background">{t.cancel}</button>
              <button type="button" onClick={confirmEnrollment} className="min-h-11 flex-1 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-navy">{t.confirm}</button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
