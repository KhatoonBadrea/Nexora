import { useState } from "react";

const CONTENT = {
  ar: {
    label: "باب مفتوح على مجالات التعلم",
    group: "مراحل التعلم",
    fields: ["البرمجة", "التصميم", "تحليل البيانات", "الذكاء الاصطناعي", "اللغات"],
    stages: [
      ["اكتشف", "مجالات جديدة تثير اهتمامك"],
      ["تعلّم", "محتوى منظم، خطوة بعد خطوة"],
      ["تطوّر", "مهارات تستخدمها في الواقع"],
    ],
  },
  en: {
    label: "A door opening onto fields of learning",
    group: "Learning stages",
    fields: ["Programming", "Design", "Data analytics", "Artificial intelligence", "Languages"],
    stages: [
      ["Discover", "New fields that spark your interest"],
      ["Learn", "Structured content, step by step"],
      ["Grow", "Skills you can put to work"],
    ],
  },
};

const OPEN_ANGLES = [68, 76, 84];

export default function AboutVisual({ isArabic }) {
  const [active, setActive] = useState(0);
  const t = CONTENT[isArabic ? "ar" : "en"];

  return (
    <div className="nx-about-visual" style={{ "--open": `${OPEN_ANGLES[active]}deg`, "--stage": active }}>
      <div className="nx-about-stage">
        <div className="nx-about-beams" aria-hidden="true" />
        <div className="nx-about-door" dir="ltr" role="img" aria-label={t.label}>
          <div className="nx-about-door-arch" />
          {/* tunnel walls: rings stacked in depth give the doorway real thickness */}
          {Array.from({ length: 10 }, (_, i) => (
            <i className="nx-about-ring" key={i} style={{ "--k": i + 1 }} />
          ))}
          <div className="nx-about-door-floor" />
          <div className="nx-about-door-back" />
          <div className="nx-about-door-bloom" />
          <div className="nx-about-door-window" aria-hidden="true">
            {/* three copies: the loop never shows an empty row above or below the current word */}
            <ul className="nx-about-door-fields" dir={isArabic ? "rtl" : "ltr"}>
              {[...t.fields, ...t.fields, ...t.fields].map((field, index) => (
                <li key={`${field}-${index}`}>{field}</li>
              ))}
            </ul>
          </div>
          {["is-left", "is-right"].map((side) => (
            <div className={`nx-about-leaf ${side}`} key={side}>
              <div className="nx-about-leaf-face is-back" />
              <div className="nx-about-leaf-edge" />
              <div className="nx-about-leaf-face">
                <i /><i /><b />
              </div>
            </div>
          ))}
        </div>
        <div className="nx-about-pool" aria-hidden="true" />
      </div>

      <div className="nx-about-stages" role="group" aria-label={t.group}>
        {t.stages.map(([name], index) => (
          <button type="button" key={name} aria-pressed={active === index} onClick={() => setActive(index)}>
            {name}
          </button>
        ))}
      </div>
      <p className="nx-about-stage-line" key={`${isArabic}-${active}`} aria-live="polite">
        {t.stages[active][1]}
      </p>
    </div>
  );
}