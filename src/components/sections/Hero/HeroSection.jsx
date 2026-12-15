import { useNavigate } from "react-router-dom";
import HeroIllustration from "./HeroIllustration";
import Button from "../../common/Button/Button";
import "./HeroSection.css";

const CONTENT = {
  ar: {
    welcome: "مرحباً بك في Nexora",
    title: "تعلّم بلا حدود.",
    text: "اكتشف مهارات جديدة، وتعلّم من خبراء، وحوّل طموحاتك إلى إنجازات حقيقية.",
    primary: "استكشف الدورات",
    secondary: "اكتشف Nexora",
    art: "لابتوب تعليمي تحيط به قبعة تخرج وكتاب مفتوح وأيقونات تعليمية ومسارات ضوئية",
  },
  en: {
    welcome: "Welcome to Nexora",
    title: "Learn Beyond Limits.",
    text: "Discover new skills, explore expert-led courses, and turn your ambitions into real achievements.",
    primary: "Explore Courses",
    secondary: "Discover Nexora",
    art: "An educational laptop surrounded by a graduation cap, an open book, learning icons and glowing orbit trails",
  },
};

export default function HeroSection({
  lang = "ar",
  onExplore,
  onDiscover,
}) {
  const navigate = useNavigate();
  const t = CONTENT[lang] ?? CONTENT.ar;

  const handleExplore = onExplore ?? (() => navigate("/courses"));
  const handleDiscover = onDiscover ?? (() => navigate("/about"));

  return (
    <section className="nxh relative min-h-screen min-[1400px]:pt-32 " dir={lang === "en" ? "ltr" : "rtl"} lang={lang}>
      <div className="nxh__copy">
        <span className="nxh__label nxh-item">{t.welcome}</span>
        <h1 className="nxh__title nxh-item">{t.title}</h1>
        <p className="nxh__text nxh-item">{t.text}</p>

        <div className="nxh__actions nxh-item">
  <Button
    className="nxh__btn"
    onClick={handleExplore}
  >
    {t.primary}
  </Button>

  <Button
    className="nxh__btn nxh__btn--ghost"
    onClick={handleDiscover}
  >
    {t.secondary}
  </Button>
</div>
      </div>

      <HeroIllustration label={t.art} />
    </section>
  );
}
