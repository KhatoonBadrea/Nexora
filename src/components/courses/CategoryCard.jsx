import { Link } from "react-router-dom";
import {
  ArrowUpLeft,
  ArrowUpRight,
  MoveUpRight,
  Palette,
  Megaphone,
  Sparkles,
  Languages,
} from "lucide-react";

const VISUALS = {
  Programming: (
    <div className="category-visual category-visual--code" aria-hidden="true">
      <div className="code-window">
        <div className="code-window__top">
          <i /><i /><i />
          <span>nexora.dev</span>
        </div>
        <div className="code-lines">
          <span><b>01</b><i className="code-purple">const</i> future = <i className="code-cyan">"yours"</i>;</span>
          <span><b>02</b><i className="code-pink">function</i> create() {"{"}</span>
          <span><b>03</b>&nbsp;&nbsp;build(<i className="code-cyan">ideas</i>);</span>
          <span><b>04</b>{"}"}</span>
        </div>
      </div>
      <span className="visual-orbit visual-orbit--one" />
      <span className="visual-orbit visual-orbit--two" />
      <span className="visual-spark">✳</span>
    </div>
  ),
  Design: (
    <div className="category-visual category-visual--design" aria-hidden="true">
      <span className="design-shape design-shape--ring" />
      <span className="design-shape design-shape--canvas">
        <Palette size={58} strokeWidth={1.35} />
      </span>
      <span className="design-shape design-shape--swatch design-shape--swatch-one" />
      <span className="design-shape design-shape--swatch design-shape--swatch-two" />
      <span className="design-shape design-shape--swatch design-shape--swatch-three" />
      <span className="design-shape design-shape--cursor">↖</span>
      <span className="design-label">IDEAS INTO VISUALS</span>
    </div>
  ),
  "Data Analytics": (
    <div className="category-visual category-visual--data" aria-hidden="true">
      <div className="data-bars"><i /><i /><i /><i /><i /><i /><i /></div>
      <svg viewBox="0 0 220 100" className="data-chart">
        <path d="M5 78 C35 72 40 44 68 55 S105 72 128 36 S170 43 215 8" />
        <path className="data-chart__area" d="M5 78 C35 72 40 44 68 55 S105 72 128 36 S170 43 215 8 L215 100 L5 100Z" />
      </svg>
      <span className="data-float">+28.6%</span>
    </div>
  ),
  Marketing: (
    <div className="category-visual category-visual--marketing" aria-hidden="true">
      <span className="marketing-orb marketing-orb--back" />
      <span className="marketing-orb marketing-orb--front">
        <Megaphone size={58} strokeWidth={1.45} />
      </span>
      <span className="marketing-burst marketing-burst--one">✳</span>
      <span className="marketing-burst marketing-burst--two">✦</span>
      <span className="marketing-tag">CAMPAIGN<br />REACH</span>
    </div>
  ),
  "Artificial Intelligence": (
    <div className="category-visual category-visual--ai" aria-hidden="true">
      <span className="ai-orbit ai-orbit--one" />
      <span className="ai-orbit ai-orbit--two" />
      <span className="ai-core"><Sparkles size={58} strokeWidth={1.35} /></span>
      <span className="ai-node ai-node--one">AI</span>
      <span className="ai-node ai-node--two">✳</span>
      <span className="ai-node ai-node--three">✧</span>
      <span className="ai-caption">THINK · CREATE · LEARN</span>
    </div>
  ),
  "English Learning": (
    <div className="category-visual category-visual--english" aria-hidden="true">
      <span className="english-bubble english-bubble--back">Hello!</span>
      <span className="english-bubble english-bubble--front">Aa</span>
      <span className="english-spark english-spark--one">✳</span>
      <span className="english-spark english-spark--two">✦</span>
      <span className="english-caption"><Languages size={18} /> SPEAK WITH CONFIDENCE</span>
    </div>
  ),
};

export default function CategoryCard({ category, language = "ar", index = 0 }) {
  const isArabic = language === "ar";
  const Icon = category.icon;
  const label = category.label?.[language] ?? category.label?.en ?? "";
  const description =
    category.description?.[language] ?? category.description?.en ?? "";
  const categoryKey =
    category.categoryKey ??
    String(category.key ?? "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-");
  const Arrow = isArabic ? ArrowUpLeft : ArrowUpRight;

  return (
    <article
      className={`category-card category-card--${category.accent} category-card--${index + 1}`}
      style={{ "--card-index": index }}
    >
      <div className="category-card__top">
        <span className="category-card__number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {VISUALS[category.key] ?? (
        <div className="category-visual category-visual--fallback" aria-hidden="true">
          <Icon size={76} strokeWidth={1.2} />
        </div>
      )}

      <div className="category-card__content">
        <div className="category-card__title-row">
          <h3>{label}</h3>
          <span className="category-card__icon"><Icon size={18} /></span>
        </div>
        <p>{description}</p>
        <Link
          to={`/courses?category=${encodeURIComponent(categoryKey)}`}
          className="category-card__explore"
          aria-label={
            isArabic
              ? `اكتشف دورات مجال ${label}`
              : `Explore ${label} courses`
          }
        >
          {isArabic ? "اكتشف المجال" : "EXPLORE FIELD"}
          <Arrow size={17} />
        </Link>
      </div>

      <span className="category-card__color-line" />
      <span className="category-card__hover-arrow"><MoveUpRight size={18} /></span>
    </article>
  );
}
