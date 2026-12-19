import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import logoLight from "../../assets/icons/logo/NexoraLogoLight.svg";
import logoDark from "../../assets/icons/logo/NexoraLogoDark.svg";
import Container from "../common/Container/Container";
import { CATEGORIES } from "../../constants/categories";
import { useThemeStore } from "../../stores/useThemeStore";
import { useLanguageStore } from "../../stores/useLanguageStore";

const COPY = {
  ar: {
    description:
      "مساحة تعليمية تجمع مجالات متنوعة في تجربة واحدة واضحة، تساعدك على اكتشاف ما يلهمك وتطوير مهاراتك خطوة بخطوة.",
    cta: "ابدأ رحلتك التعليمية",
    exploreTitle: "استكشف",
    fieldsTitle: "المجالات",
    links: [
      { label: "الرئيسية", to: "/" },
      { label: "جميع الدورات", to: "/courses" },
      { label: "الدورات المميزة", to: "/courses?featured=true" },
      { label: "من نحن", to: "/about" },
    ],
    tagline: "تعلّم. اكتشف. تطوّر.",
    rights: "جميع الحقوق محفوظة.",
    backToTop: "العودة إلى الأعلى",
    footerLabel: "تذييل الموقع",
    exploreLabel: "روابط سريعة",
    fieldsLabel: "مجالات التعلم",
  },
  en: {
    description:
      "A learning space that brings diverse fields into one clear experience, helping you discover what inspires you and grow your skills step by step.",
    cta: "Start your learning journey",
    exploreTitle: "Explore",
    fieldsTitle: "Fields",
    links: [
      { label: "Home", to: "/" },
      { label: "All courses", to: "/courses" },
      { label: "Featured courses", to: "/courses?featured=true" },
      { label: "About", to: "/about" },
    ],
    tagline: "Learn. Discover. Grow.",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    footerLabel: "Site footer",
    exploreLabel: "Quick links",
    fieldsLabel: "Learning fields",
  },
};

const slugify = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

export default function Footer() {
  const language = useLanguageStore((state) => state.language);
  const theme = useThemeStore((state) => state.theme);

  const isArabic = language === "ar";
  const t = COPY[isArabic ? "ar" : "en"];
  const logo = theme === "dark" ? logoDark : logoLight;
  const ForwardArrow = isArabic ? ArrowLeft : ArrowRight;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer
      lang={language}
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={t.footerLabel}
      className="relative isolate mt-4 overflow-hidden border-t border-border bg-surface text-text-primary"
    >
      {/* Ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -end-32 -z-10 size-[26rem] rounded-full bg-aqua/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -start-24 -z-10 size-[24rem] rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent"
      />

      <Container className="py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_0.7fr_1fr] lg:gap-14">
          {/* Brand */}
          <div className="max-w-md">
            <Link
              to="/"
              aria-label={isArabic ? "الصفحة الرئيسية لـ Nexora" : "Nexora home"}
              className="inline-flex shrink-0"
            >
              <img
                src={logo}
                alt="Nexora"
                className="block h-9 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 text-sm leading-7 text-text-secondary">
              {t.description}
            </p>

            <Link
              to="/courses"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(0,67,254,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(0,67,254,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <GraduationCap size={17} strokeWidth={2} aria-hidden="true" />
              <span>{t.cta}</span>
              <ForwardArrow
                size={16}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              />
            </Link>
          </div>

          {/* Quick links */}
          <nav aria-label={t.exploreLabel}>
            <h2 className="text-sm font-extrabold text-text-primary">
              {t.exploreTitle}
            </h2>
            <span
              aria-hidden="true"
              className="mt-3 block h-0.5 w-8 rounded-full bg-primary/60"
            />
            <ul className="mt-3 flex flex-col gap-1">
              {t.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 rounded-lg py-1.5 text-sm text-text-secondary transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-primary/35 transition-all duration-200 group-hover:w-3 group-hover:bg-primary"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Learning fields */}
          <nav aria-label={t.fieldsLabel}>
            <h2 className="text-sm font-extrabold text-text-primary">
              {t.fieldsTitle}
            </h2>
            <span
              aria-hidden="true"
              className="mt-3 block h-0.5 w-8 rounded-full bg-aqua"
            />
            <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {CATEGORIES.map((category) => {
                const label =
                  category.label?.[language] ??
                  category.label?.en ??
                  "";
                const key = slugify(category.key);

                return (
                  <li key={category.key}>
                    <Link
                      to={`/courses?category=${encodeURIComponent(key)}`}
                      className="group inline-flex items-center gap-2 rounded-lg py-1.5 text-sm text-text-secondary transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-aqua transition-colors duration-200 group-hover:bg-primary"
                      />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:flex-row sm:text-start">
          <p className="text-xs leading-6 text-text-secondary">
            © {year} Nexora. {t.rights}
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
            {t.tagline}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.backToTop}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors duration-200 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowUp size={15} strokeWidth={2.2} aria-hidden="true" />
            <span>{t.backToTop}</span>
          </button>
        </div>
      </Container>
    </footer>
  );
}
