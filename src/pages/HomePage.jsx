import { useLanguageStore } from "../stores/useLanguageStore";
import AboutSection from "../components/sections/About/AboutSection";
import Categories from "../components/sections/Categories/Categories";
import FeaturedCourses from "../components/sections/FeaturedCourses/FeaturedCourses";
import HeroSection from "../components/sections/Hero/HeroSection";
import WelcomeGate from "../components/sections/Hero/WelcomeGate";
import SkeletonProvider from "../components/ui/Skeleton/SkeletonProvider";
import MainLayout from "../layouts/MainLayout";
import CTASection from "../components/sections/CTA/CTASection";

export default function HomePage() {
  const language = useLanguageStore((state) => state.language);

  return (
    <SkeletonProvider>
      <WelcomeGate skipLabel={language === "ar" ? "تخطي" : "Skip"}>
        <MainLayout>
          <HeroSection lang={language} />
          <FeaturedCourses />
          <Categories />
          <AboutSection lang={language} />
          <CTASection lang={language} />
        </MainLayout>
      </WelcomeGate>
    </SkeletonProvider>
  );
}
