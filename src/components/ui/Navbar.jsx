
import logoLight from "../../assets/icons/logo/NexoraLogoLight.svg";
import logoDark from "../../assets/icons/logo/NexoraLogoDark.svg";

import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";

import { useThemeStore } from "../../stores/useThemeStore";
import { useLanguageStore } from "../../stores/useLanguageStore";

import Button from "../common/Button/Button";
import Search from "../common/Search/Search";

// Theme Toggle Button
const ThemeButton = ({ isDark, isArabic, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={
      isDark
        ? isArabic
          ? "تفعيل الوضع الفاتح"
          : "Switch to light mode"
        : isArabic
          ? "تفعيل الوضع الداكن"
          : "Switch to dark mode"
    }
    className="flex size-9 items-center justify-center rounded-full
               text-text-primary transition-colors duration-200
               hover:bg-light-blue dark:hover:bg-surface-secondary sm:size-10"
  >
    {isDark ? (
      <Sun size={19} strokeWidth={1.8} />
    ) : (
      <Moon size={19} strokeWidth={1.8} />
    )}
  </button>
);

// Language Toggle Button
const LanguageButton = ({ isArabic, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
    className="flex h-9 min-w-9 items-center justify-center
               rounded-full px-2 text-xs font-semibold
               text-text-primary transition-colors duration-200
               hover:bg-light-blue dark:hover:bg-surface-secondary
               sm:h-10 sm:min-w-12 sm:px-3 sm:text-sm"
  >
    {isArabic ? "EN" : "AR"}
  </button>
);

// Login Button
const LoginButton = ({ isArabic, onClick }) => (
  <Button
    to="/login"
    onClick={onClick}
    className="inline-flex items-center justify-center
               rounded-[12px] bg-primary
               px-6 py-2.5 text-sm font-semibold text-white
               shadow-sm active:scale-[0.97]"
  >
    {isArabic ? "تسجيل الدخول" : "Login"}
  </Button>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { theme, toggleTheme } = useThemeStore();
  const { language, toggleLanguage } = useLanguageStore();

  const isArabic = language === "ar";
  const isDark = theme === "dark";

  const logo = isDark ? logoDark : logoLight;

  const navLinks = [
    {
      label: isArabic ? "الرئيسية" : "Home",
      to: "/",
    },
    {
      label: isArabic ? "الدورات" : "Courses",
      to: "/courses",
    },
    {
      label: isArabic ? "من نحن" : "About",
      to: "/about",
    },
  ];

  // Shrink Navbar when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu with Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `relative rounded-full px-3 py-2 text-sm font-medium
     transition-colors duration-200
     ${
       isActive
         ? "text-primary"
         : "text-text-secondary hover:text-primary"
     }`;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label={isArabic ? "القائمة الرئيسية" : "Main navigation"}
        className={`relative mx-auto w-full overflow-hidden
          border border-[var(--navbar-border)]
          bg-[var(--navbar-background)]
          shadow-[0_8px_30px_rgba(16,42,86,0.07)]
          backdrop-blur-xl
          transition-[max-width,padding,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${
            isMenuOpen
              ? "max-w-7xl rounded-3xl px-3.5 py-3 sm:px-5"
              : `rounded-[28px] ${
                  isScrolled
                    ? "max-w-6xl px-3.5 py-2.5 sm:px-5"
                    : "max-w-7xl px-3.5 py-3.5 sm:px-6"
                }`
          }`}
      >
        {/* Main Navbar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="Nexora Home"
            className="shrink-0 text-2xl font-extrabold
                       tracking-tight text-navy dark:text-white"
          >
            <img
              src={logo}
              alt="Nexora"
              className="block h-8 w-auto shrink-0 object-contain sm:h-9"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Search */}
          <div className="hidden min-w-0 flex-1 justify-center lg:flex">
            <Search />
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-1 lg:flex">
            <LanguageButton
              isArabic={isArabic}
              onToggle={toggleLanguage}
            />

            <ThemeButton
              isDark={isDark}
              isArabic={isArabic}
              onToggle={toggleTheme}
            />

            <LoginButton isArabic={isArabic} />
          </div>

          {/* Mobile Actions: Language + Theme + Search + Menu */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1 lg:hidden">
            <LanguageButton
              isArabic={isArabic}
              onToggle={toggleLanguage}
            />

            <ThemeButton
              isDark={isDark}
              isArabic={isArabic}
              onToggle={toggleTheme}
            />

            <Search />

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={
                isMenuOpen
                  ? isArabic
                    ? "إغلاق القائمة"
                    : "Close menu"
                  : isArabic
                    ? "فتح القائمة"
                    : "Open menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="flex size-9 shrink-0 items-center justify-center
                         rounded-full text-text-primary
                         transition-colors duration-200
                         hover:bg-light-blue dark:hover:bg-surface-secondary
                         sm:size-10"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div
          id="mobile-navigation"
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
            isMenuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="mt-3 flex flex-col gap-2 border-t border-border pt-4 pb-1">

              {/* Mobile Navigation Links */}
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium
                     transition-colors duration-200
                     ${
                       isActive
                         ? "bg-light-blue text-primary dark:bg-surface-secondary"
                         : "text-text-primary hover:bg-light-blue dark:hover:bg-surface-secondary"
                     }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              {/* Mobile Login */}
              <div className="mt-1 border-t border-border pt-3 [&>a]:w-full">
                <LoginButton
                  isArabic={isArabic}
                  onClick={closeMenu}
                />
              </div>

            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
