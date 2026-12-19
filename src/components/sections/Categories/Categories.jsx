import Container from "../../common/Container/Container";
import CategoryCard from "../../courses/CategoryCard";
import { CATEGORIES } from "../../../constants/categories";
import { useLanguageStore } from "../../../stores/useLanguageStore";
import "./Categories.css";

export default function Categories() {
  const language = useLanguageStore((state) => state.language);
  const isArabic = language === "ar";

  return (
    <section
      id="categories"
      lang={language}
      dir={isArabic ? "rtl" : "ltr"}
      className="categories-section"
    >
      <div className="categories-section__ambient categories-section__ambient--one" />
      <div className="categories-section__ambient categories-section__ambient--two" />

      <Container className="relative z-10">
        <header className="categories-heading">
          <div className="categories-heading__eyebrow">
            <span className="categories-heading__eyebrow-dot" />
            {isArabic ? "مساحات لاكتشاف شغفك" : "ROOM TO DISCOVER"}
          </div>

          <div className="categories-heading__main">
            <h2>
              {isArabic ? (
                <>كل مهارة تبدأ <span>بفضول.</span></>
              ) : (
                <>Every skill starts <span>with curiosity.</span></>
              )}
            </h2>
            <p>
              {isArabic
                ? "اختر المسار الذي يشبه طموحك، واترك لنا مهمة إلهام خطوتك التالية."
                : "Choose the path that matches your ambition. We’ll help inspire your next move."}
            </p>
          </div>
        </header>

        <div className="categories-grid">
          {CATEGORIES.map((category, index) => (
            <CategoryCard
              key={category.key}
              category={category}
              language={language}
              index={index}
            />
          ))}
        </div>

        <div className="categories-footer">
          {/* <span>{isArabic ? "ستة مجالات، احتمالات بلا حدود" : "SIX FIELDS. ENDLESS POSSIBILITIES."}</span> */}
          <span className="categories-footer__rule" />
          {/* <span>{isArabic ? "ابدأ من هنا" : "START HERE"} ↗</span> */}
        </div>
      </Container>
    </section>
  );
}
