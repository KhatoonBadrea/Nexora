import { Link } from "react-router-dom";
import { ArrowUpLeft, ArrowUpRight, Compass } from "lucide-react";
import Container from "../components/common/Container/Container";
import MainLayout from "../layouts/MainLayout";
import { useLanguageStore } from "../stores/useLanguageStore";

export default function NotFoundPage() {
  const language = useLanguageStore((state) => state.language);
  const isArabic = language === "ar";

  return (
    <MainLayout>
      <section lang={language} dir={isArabic ? "rtl" : "ltr"} className="relative isolate min-h-[78vh] overflow-hidden bg-[radial-gradient(ellipse_at_12%_18%,rgba(76,125,255,0.15),transparent_34%),radial-gradient(ellipse_at_88%_82%,rgba(133,206,209,0.17),transparent_32%)] py-24">
        <Container className="flex min-h-[62vh] flex-col items-center justify-center text-center">
          <div className="flex size-24 items-center justify-center rounded-[2rem] border border-primary/15 bg-surface text-primary shadow-xl shadow-primary/10"><Compass size={42} /></div>
          <p className="mt-7 text-sm font-extrabold tracking-[0.2em] text-primary">404</p>
          <h1 className="mt-2 text-3xl font-extrabold text-text-primary">{isArabic ? "الصفحة غير موجودة" : "Page not found"}</h1>
          <p className="mt-3 max-w-md text-sm leading-7 text-text-secondary">{isArabic ? "يبدو أن الرابط الذي تحاول الوصول إليه غير متاح. يمكنك العودة واستكشاف Nexora من جديد." : "The page you're looking for isn't available. Head back and continue exploring Nexora."}</p>
          <Link to="/" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-navy">{isArabic ? "العودة للرئيسية" : "Back to home"}{isArabic ? <ArrowUpLeft size={17} /> : <ArrowUpRight size={17} />}</Link>
        </Container>
      </section>
    </MainLayout>
  );
}
