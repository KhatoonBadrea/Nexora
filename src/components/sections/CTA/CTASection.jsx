import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguageStore } from "../../../stores/useLanguageStore";
import "./CTASection.css";

const CONTENT = {
  ar: {
    eyebrow: "خطوتك التالية تبدأ هنا",
    title: "دورتك القادمة… وبداية إنجاز جديد.",
    description:
      "استكشف الدورات، اختر ما يناسب أهدافك، وسجّل لتبدأ التعلّم وتحوّل معرفتك إلى مهارة.",
    button: "استكشف الدورات وسجّل الآن",
    note: "يمكنك التسجيل في الدورة مباشرة من صفحة تفاصيلها",
    artLabel: "رسم توضيحي لمسار تعلّم يتجه نحو هدف",
  },
  en: {
    eyebrow: "YOUR NEXT STEP STARTS HERE",
    title: "Your next course. Your next achievement.",
    description:
      "Explore the courses, choose the one that fits your goals, and enroll to turn what you learn into real skills.",
    button: "Explore courses & enroll",
    note: "You can enroll directly from a course’s details page",
    artLabel: "Illustration of a learning path leading toward a goal",
  },
};

function LearningPathArt({ label }) {
  return (
    <svg
      className="nxc-art"
      viewBox="0 0 440 280"
      role="img"
      aria-label={label}
      fill="none"
    >
      <defs>
        <linearGradient id="nxc-path" x1="52" y1="222" x2="370" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#85CED1" />
          <stop offset=".52" stopColor="#4C7DFF" />
          <stop offset="1" stopColor="#A8D5F6" />
        </linearGradient>
        <linearGradient id="nxc-orb" x1="260" y1="30" x2="340" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#85CED1" />
          <stop offset="1" stopColor="#4C7DFF" />
        </linearGradient>
        <filter id="nxc-glow" x="0" y="0" width="440" height="280" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <ellipse cx="225" cy="224" rx="162" ry="25" fill="#4C7DFF" opacity=".08" />
      <path d="M42 220C95 220 104 177 155 177S213 204 253 158 300 102 392 70"
        stroke="url(#nxc-path)" strokeWidth="2" strokeDasharray="5 8" strokeLinecap="round" opacity=".8" />
      <path d="M42 220C95 220 104 177 155 177S213 204 253 158 300 102 392 70"
        stroke="#85CED1" strokeWidth="12" strokeLinecap="round" opacity=".2" filter="url(#nxc-glow)" />

      <g className="nxc-art__milestone nxc-art__milestone--one">
        <circle cx="92" cy="198" r="26" fill="#85CED1" opacity=".13" />
        <rect x="69" y="175" width="46" height="46" rx="15" className="nxc-art__tile" />
        <path d="m83 199 7 7 13-15" stroke="#0043FE" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="nxc-art__milestone nxc-art__milestone--two">
        <circle cx="222" cy="173" r="31" fill="#4C7DFF" opacity=".12" />
        <rect x="195" y="146" width="54" height="54" rx="17" className="nxc-art__tile" />
        <path d="M211 183v-18m11 18v-27m11 27v-12" stroke="#4C7DFF" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="nxc-art__milestone nxc-art__milestone--three">
        <circle cx="334" cy="95" r="36" fill="#85CED1" opacity=".16" />
        <circle cx="334" cy="95" r="27" fill="url(#nxc-orb)" />
        <path d="m322 95 8 8 17-19" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <circle cx="42" cy="220" r="5" fill="#85CED1" />
      <circle cx="392" cy="70" r="5" fill="#4C7DFF" />
      <circle cx="151" cy="63" r="3" fill="#85CED1" />
      <circle cx="375" cy="177" r="4" fill="#85CED1" />
      <path d="m150 50 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#85CED1" opacity=".8" />
      <path d="m385 132 2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5 2.5-6.5Z" fill="#4C7DFF" opacity=".65" />
    </svg>
  );
}

export default function CTASection() {
  const language = useLanguageStore((state) => state.language);
  const sectionRef = useRef(null);
  const t = CONTENT[language] ?? CONTENT.ar;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("nxc-is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("nxc-is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.22 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="nxc-section"
      dir={language === "en" ? "ltr" : "rtl"}
      lang={language}
      aria-labelledby="nxc-title"
    >
      <div className="nxc-shell">
        <div className="nxc-copy">
          <span className="nxc-eyebrow">{t.eyebrow}</span>
          <h2 className="nxc-title" id="nxc-title">{t.title}</h2>
          <p className="nxc-description">{t.description}</p>
          <Link className="nxc-button" to="/courses">
            <span>{t.button}</span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11m-5-5 5 5-5 5" />
            </svg>
          </Link>
          <span className="nxc-note">{t.note}</span>
        </div>

        <div className="nxc-visual">
          <span className="nxc-visual__halo" aria-hidden="true" />
          <LearningPathArt label={t.artLabel} />
        </div>
        <span className="nxc-decoration nxc-decoration--one" aria-hidden="true" />
        <span className="nxc-decoration nxc-decoration--two" aria-hidden="true" />
      </div>
    </section>
  );
}
