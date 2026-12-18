import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Compass,
  Lightbulb,
  Rocket,
  Users,
  Waypoints,
} from "lucide-react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { useLanguageStore } from "../stores/useLanguageStore";
import AboutVisual from "../components/sections/AboutPage/AboutVisual";
import StoryPath from "../components/sections/AboutPage/StoryPath";
import useScrollProgress from "../components/sections/AboutPage/useScrollProgress";
import "../components/sections/AboutPage/AboutPage.css";

const content = {
  ar: {
    heroTitle: <>المعرفة تفتح الأبواب،<br /><span>ونحن نساعدك على عبورها.</span></>,
    heroText:
      "نؤمن أن لكل شخص مساحة يستكشف فيها شغفه، ويطوّر مهاراته، ويقترب خطوة من المستقبل الذي يطمح إليه. من هنا جاءت Nexora؛ تجربة تعليمية تجمع مجالات متنوعة في مكان واحد.",
    explore: "استكشف الدورات",
    storyTitle: <>بدأت بسؤال بسيط:<br /><span>ماذا لو أصبح التعلّم أقرب؟</span></>,
    storyText:
      "في عالم تتغير فيه المهارات بسرعة، قد تبدو بداية رحلة التعلم مربكة: مصادر كثيرة، مسارات متفرقة، وخيارات لا تنتهي. تخيّلنا مساحة أكثر وضوحاً؛ مكاناً يساعد المتعلم على اكتشاف ما يناسبه، والتقدم فيه بخطوات مفهومة. هكذا تخيلنا Nexora: منصة تجعل المعرفة المتنوعة جزءاً من رحلة واحدة، وتمنح الفضول طريقاً عملياً للنمو.",
    storyNote: "لسنا هنا لنضيف المزيد من الضجيج، بل لنقرّب لك ما يستحق أن تتعلمه.",
    missionTitle: "رسالتنا ورؤيتنا",
    missionLabel: "رسالتنا",
    mission:
      "تقديم تجربة تعلم رقمية واضحة ومرنة، تساعد المتعلمين على الوصول إلى المعرفة وتطوير مهارات قابلة للتطبيق.",
    visionLabel: "رؤيتنا",
    vision:
      "أن نكون مساحة تعليمية ملهمة، تلتقي فيها الرغبة بالتعلم مع فرص التطور، وتتحول فيها المعرفة إلى إمكانيات جديدة.",
    valuesTitle: "مبادئ تصنع تجربة مختلفة.",
    valuesText: "كل تفصيل في Nexora ينطلق من مجموعة مبادئ بسيطة نريد أن يشعر بها المتعلم في كل خطوة.",
    values: [
      ["المعرفة للجميع", "نؤمن أن الوصول إلى المعرفة يجب أن يكون أسهل وأكثر وضوحاً.", "book"],
      ["التطور المستمر", "كل مهارة جديدة هي خطوة نحو نسخة أقوى من نفسك.", "growth"],
      ["الفضول والابتكار", "نشجع الأسئلة والتجربة والتفكير خارج المألوف.", "idea"],
      ["التعلم معاً", "المجتمع الداعم يجعل رحلة التعلم أكثر ثراءً واستمراراً.", "people"],
    ],
    approachTitle: <>تعلّم ما يهمك،<br /><span>بالطريقة التي تناسبك.</span></>,
    approachText:
      "من البرمجة والتصميم إلى تحليل البيانات والذكاء الاصطناعي واللغات؛ تجمع Nexora مجالات متعددة ضمن تجربة منظمة تساعدك على الاستكشاف، واختيار المسار، ومتابعة تقدمك.",
    pillars: [
      ["اكتشف", "تعرّف على مجالات جديدة واكتشف ما يثير اهتمامك.", "compass"],
      ["تعلّم", "اتبع محتوى منظماً يساعدك على بناء فهم متدرج.", "book"],
      ["تطوّر", "حوّل ما تتعلمه إلى مهارات وخطوات عملية.", "rocket"],
    ],
    ctaTitle: "مساحتك القادمة للتعلّم بانتظارك.",
    ctaText: "اكتشف الدورات، واختر المجال الذي يشبه طموحك، وابدأ من حيث أنت.",
    ctaButton: "تصفّح الدورات",
    backTop: "العودة إلى الأعلى",
  },
  en: {
    heroTitle: <>Knowledge opens doors.<br /><span>We help you step through.</span></>,
    heroText:
      "We believe everyone deserves a space to explore what they love, develop meaningful skills, and move closer to the future they imagine. Nexora brings diverse learning fields together in one thoughtful experience.",
    explore: "Explore courses",
    storyTitle: <>It started with a simple question:<br /><span>What if learning felt closer?</span></>,
    storyText:
      "In a world where skills evolve quickly, starting a learning journey can feel overwhelming: too many resources, disconnected paths, and endless choices. We imagined a clearer space—one that helps learners discover what fits them and make progress with confidence. That is the idea behind Nexora: bringing diverse knowledge into one journey and giving curiosity a practical path to grow.",
    storyNote: "We are not here to add more noise. We are here to bring what matters closer to you.",
    missionTitle: "Our mission & vision",
    missionLabel: "Our mission",
    mission:
      "To create a clear and flexible digital learning experience that helps learners access knowledge and develop practical skills.",
    visionLabel: "Our vision",
    vision:
      "To become an inspiring learning space where curiosity meets opportunity and knowledge turns into new possibilities.",
    valuesTitle: "Principles behind every experience.",
    valuesText: "Every detail at Nexora is guided by a few simple principles we want learners to feel at every step.",
    values: [
      ["Knowledge for all", "Making access to knowledge easier, clearer, and more welcoming.", "book"],
      ["Continuous growth", "Every new skill is a step towards a stronger version of yourself.", "growth"],
      ["Curiosity & innovation", "Encouraging questions, experimentation, and fresh thinking.", "idea"],
      ["Learning together", "A supportive community makes every learning journey richer.", "people"],
    ],
    approachTitle: <>Learn what matters,<br /><span>in a way that works for you.</span></>,
    approachText:
      "From programming and design to data analytics, artificial intelligence, and languages, Nexora brings diverse fields into an organized experience that helps you explore, choose a path, and keep moving forward.",
    pillars: [
      ["Discover", "Explore new fields and find what sparks your interest.", "compass"],
      ["Learn", "Follow structured content and build understanding step by step.", "book"],
      ["Grow", "Turn what you learn into skills and practical next steps.", "rocket"],
    ],
    ctaTitle: "Your next learning chapter is waiting.",
    ctaText: "Explore the courses, choose a field that matches your ambition, and begin where you are.",
    ctaButton: "Browse courses",
    backTop: "Back to top",
  },
};

const valueIcons = {
  book: BookOpen,
  growth: Waypoints,
  idea: Lightbulb,
  people: Users,
};
const pillarIcons = { compass: Compass, book: BookOpen, rocket: Rocket };

export default function AboutPage() {
  const language = useLanguageStore((state) => state.language);
  const isArabic = language === "ar";
  const t = content[isArabic ? "ar" : "en"];
  const Arrow = isArabic ? ArrowLeft : ArrowRight;
  const words = t.storyText.split(" ");

  const storyRef = useScrollProgress(0.7);
  const textRef = useScrollProgress(0.65);
  const purposeRef = useScrollProgress(0.6);
  const approachRef = useScrollProgress(0.7);
  const ctaRef = useScrollProgress(0.4);

  return (
    <MainLayout>
      <div className="nx-about-page" dir={isArabic ? "rtl" : "ltr"}>
        <section className="nx-about-hero">
          <div className="nx-about-container nx-about-hero-inner">
            <div className="nx-about-hero-copy">
              <h1 key={language}>{t.heroTitle}</h1>
              <p>{t.heroText}</p>
              <div className="nx-about-hero-actions">
                <Link to="/courses" className="nx-about-button">
                  {t.explore}
                  <Arrow size={18} />
                </Link>
                <a className="nx-about-text-link" href="#our-story">
                  {isArabic ? "اكتشف حكايتنا" : "Discover our story"}
                  <ArrowDown size={16} />
                </a>
              </div>
            </div>
            <AboutVisual isArabic={isArabic} />
          </div>
        </section>

        <section className="nx-about-story nx-about-section" id="our-story">
          <div className="nx-about-container nx-about-split">
            <div ref={storyRef} className="nx-about-story-visual">
              <StoryPath
                from={isArabic ? "فضول" : "Curiosity"}
                to={isArabic ? "تعلّم" : "Learning"}
              />
            </div>
            <div>
              <h2>{t.storyTitle}</h2>
              <p ref={textRef} className="nx-about-ink" style={{ "--count": words.length }}>
                {words.map((word, index) => (
                  <span key={`${word}-${index}`} style={{ "--i": index }}>{word} </span>
                ))}
              </p>
              <p className="nx-about-story-note">{t.storyNote}</p>
            </div>
          </div>
        </section>

        <section className="nx-about-purpose nx-about-section">
          <div className="nx-about-container">
            <h2>{t.missionTitle}</h2>
            <div ref={purposeRef} className="nx-about-purpose-grid">
              <article className="nx-about-purpose-panel">
                <h3>{t.missionLabel}</h3>
                <p>{t.mission}</p>
              </article>
              <article className="nx-about-purpose-panel is-vision">
                <h3>{t.visionLabel}</h3>
                <p>{t.vision}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="nx-about-values nx-about-section">
          <div className="nx-about-container">
            <header className="nx-about-values-head">
              <h2>{t.valuesTitle}</h2>
              <p>{t.valuesText}</p>
            </header>
            <ul className="nx-about-values-list">
              {t.values.map(([title, description, icon]) => {
                const Icon = valueIcons[icon];
                return (
                  <li className="nx-about-value" key={title}>
                    <Icon size={26} strokeWidth={1.6} />
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="nx-about-approach nx-about-section">
          <div className="nx-about-container nx-about-split">
            <div className="nx-about-approach-copy">
              <h2>{t.approachTitle}</h2>
              <p>{t.approachText}</p>
              <Link to="/courses" className="nx-about-text-link">
                {t.explore} <Arrow size={17} />
              </Link>
            </div>
            <ol ref={approachRef} className="nx-about-pillars">
              {t.pillars.map(([title, description, icon], index) => {
                const Icon = pillarIcons[icon];
                return (
                  <li className="nx-about-pillar" key={title} style={{ "--at": index * 0.34 }}>
                    <span className="nx-about-pillar-icon"><Icon size={22} /></span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section ref={ctaRef} className="nx-about-cta">
          <div className="nx-about-cta-arch">
            <div className="nx-about-container">
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaText}</p>
              <Link to="/courses" className="nx-about-button is-light">
                {t.ctaButton}
                <Arrow size={18} />
              </Link>
            </div>
          </div>
        </section>

        <div className="nx-about-container nx-about-end-link">
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            {t.backTop} <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </MainLayout>
  );
}