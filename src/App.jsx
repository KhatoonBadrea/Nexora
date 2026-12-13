import { BrowserRouter, useNavigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import HeroSection from "./components/sections/Hero/HeroSection";
import WelcomeGate from "./components/sections/Hero/WelcomeGate";
import { useLanguageStore } from "./stores/useLanguageStore";

function HomePage() {
  const language = useLanguageStore((state) => state.language);
  const navigate = useNavigate();

  return (
    <WelcomeGate skipLabel={language === "ar" ? "تخطي" : "Skip"}>
      <MainLayout>
        <HeroSection
          lang={language}
          onExplore={() => navigate("/courses")}
          onDiscover={() => navigate("/about")}
        />
      </MainLayout>
    </WelcomeGate>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <HomePage />
    </BrowserRouter>
  );
}
