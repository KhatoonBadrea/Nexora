import { BrowserRouter } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import HeroSection from "./components/sections/Hero/HeroSection";
import FeaturedCourses from "./components/sections/FeaturedCourses/FeaturedCourses";
import WelcomeGate from "./components/sections/Hero/WelcomeGate";
import SkeletonProvider from "./components/ui/Skeleton/SkeletonProvider";
import { useLanguageStore } from "./stores/useLanguageStore";

function HomePage() {
  const language = useLanguageStore((state) => state.language);

  return (
    <SkeletonProvider>
      <WelcomeGate skipLabel={language === "ar" ? "تخطي" : "Skip"}>
        <MainLayout>
          <HeroSection lang={language} />

          <FeaturedCourses />
        </MainLayout>
      </WelcomeGate>
    </SkeletonProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <HomePage />
    </BrowserRouter>
  );
}
