import { useEffect, useRef, useState } from "react";
import AboutIllustration from "./AboutIllustration";
import "./AboutSection.css";

const CONTENT = {
  ar: {
    eyebrow: "عن NEXORA",
    title: "معرفة أكثر، ومجالات أوسع.",
    description:
      "من البرمجة إلى التصميم والذكاء الاصطناعي، تجمع Nexora مسارات تعليمية متنوعة في تجربة واحدة.",
    art: "لابتوب يعرض منصة تعليمية، تحيط به قبعة تخرج ومجموعة كتب وأيقونات تعليمية",
    features: [
      { icon: "play", title: "دورات عالية الجودة", detail: "محتوى تعليمي مختار بعناية" },
      { icon: "chart", title: "تعلّم بمرونة", detail: "تقدّم وفق وقتك وسرعتك" },
      { icon: "community", title: "مجتمع تعليمي داعم", detail: "تعلّم يفتح مجالاً للتواصل" },
      { icon: "award", title: "شهادات متقدمة", detail: "إنجازات تواكب رحلتك" },
    ],
  },
  en: {
    eyebrow: "ABOUT NEXORA",
    title: "More to learn. More to explore.",
    description:
      "From programming to design and artificial intelligence, Nexora brings diverse learning paths together in one place.",
    art: "A laptop displaying a learning platform, surrounded by a graduation cap, books, and learning icons",
    features: [
      { icon: "play", title: "Quality courses", detail: "Carefully curated learning content" },
      { icon: "chart", title: "Flexible learning", detail: "Progress at your own pace" },
      { icon: "community", title: "Learning community", detail: "A space to connect and learn" },
      { icon: "award", title: "Advanced certificates", detail: "Milestones along your journey" },
    ],
  },
};

function FeatureIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      {type === "play" && <><rect x="3.5" y="5" width="17" height="14" rx="3" /><path d="m10 9 5 3-5 3z" /></>}
      {type === "chart" && <><path d="M4 19V5M4 19h16" /><rect x="7" y="11" width="3" height="5" rx=".8" /><rect x="12" y="8" width="3" height="8" rx=".8" /><rect x="17" y="4" width="3" height="12" rx=".8" /></>}
      {type === "community" && <><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1.2A4.8 4.8 0 0 1 8.3 13h1.4a4.8 4.8 0 0 1 4.8 4.8V19z" /><path d="M16 5.3a3 3 0 0 1 0 5.8M17 13.2a4.7 4.7 0 0 1 3.5 4.6V19" /></>}
      {type === "award" && <><circle cx="12" cy="9" r="5.5" /><path d="m8.5 14-1 6 4.5-2.5 4.5 2.5-1-6M10 9l1.3 1.3L14.5 7" /></>}
    </svg>
  );
}

export default function AboutSection({ lang = "ar" }) {
  const t = CONTENT[lang] ?? CONTENT.ar;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isVisible) return undefined;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -7% 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      className={`nxa-section${isVisible ? " is-visible" : ""}`}
      dir={lang === "en" ? "ltr" : "rtl"}
      lang={lang}
      aria-labelledby="nxa-title"
    >
      <div className="nxa-container">
        <div className="nxa-visual">
          <span className="nxa-visual__aura" aria-hidden="true" />
          <AboutIllustration label={t.art} />
        </div>

        <div className="nxa-content">
          <span className="nxa-eyebrow">{t.eyebrow}</span>
          <h2 className="nxa-title" id="nxa-title">{t.title}</h2>
          <p className="nxa-description">{t.description}</p>

          <div className="nxa-features">
            {t.features.map((feature) => (
              <article className="nxa-feature" key={feature.icon}>
                <span className="nxa-feature__icon">
                  <FeatureIcon type={feature.icon} />
                </span>
                <span className="nxa-feature__copy">
                  <strong>{feature.title}</strong>
                  <small>{feature.detail}</small>
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
