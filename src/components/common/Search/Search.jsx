import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

import {
  Search as SearchIcon,
  X,
  BookOpen,
  ArrowUpRight,
  Mic,
} from "lucide-react";

import { useThemeStore } from "../../../stores/useThemeStore";
import { useLanguageStore } from "../../../stores/useLanguageStore";

import {
  MOCK_COURSES,
  POPULAR_SEARCHES,
  SEARCH_CONTENT,
} from "../../../constants/searchData";

export default function Search() {
  const navigate = useNavigate();

  const { theme } = useThemeStore();
  const { language } = useLanguageStore();

  const isDark = theme === "dark";
  const isArabic = language === "ar";
  const t = SEARCH_CONTENT[isArabic ? "ar" : "en"];

  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [isListening, setIsListening] = useState(false);

  const containerRef = useRef(null);
  const mobileOverlayRef = useRef(null);
  const dropdownRef = useRef(null);
  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const [dropdownPosition, setDropdownPosition] = useState({});

  const focusSearchInput = () => {
    const input = window.matchMedia("(max-width: 1023px)").matches
      ? mobileInputRef.current
      : desktopInputRef.current;

    input?.focus();
  };

  const filteredCourses = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) {
      return MOCK_COURSES.slice(0, 3);
    }

    return MOCK_COURSES.filter((course) => {
      const searchableValues = [
        course.title?.ar,
        course.title?.en,
        course.category?.ar,
        course.category?.en,
        course.instructor?.ar,
        course.instructor?.en,
        course.level?.ar,
        course.level?.en,
      ].filter(Boolean);

      return searchableValues.some((value) =>
        String(value).toLowerCase().includes(searchTerm)
      );
    });
  }, [query]);

  const openSearch = () => {
    setIsExpanded(true);
    requestAnimationFrame(() => {
      focusSearchInput();
    });
  };

  const closeSearch = () => {
    setIsExpanded(false);
    setQuery("");
    setIsListening(false);
    recognitionRef.current?.stop();
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        openSearch();
      }

      if (event.key === "Escape") {
        closeSearch();
      }
    };

    const handleOutsideClick = (event) => {
      const clickedInsideSearch =
        containerRef.current?.contains(event.target) ||
        mobileOverlayRef.current?.contains(event.target) ||
        dropdownRef.current?.contains(event.target);

      if (!clickedInsideSearch) {
        closeSearch();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    if (!isExpanded) return undefined;

    const updateDropdownPosition = () => {
      if (window.matchMedia("(max-width: 1023px)").matches) return;

      const bounds = containerRef.current?.getBoundingClientRect();
      if (!bounds || bounds.width === 0) {
        closeSearch();
        return;
      }

      setDropdownPosition({
        top: bounds.bottom + 10,
        right: window.innerWidth - bounds.right,
      });
    };

    updateDropdownPosition();
    window.addEventListener("resize", updateDropdownPosition);
    window.addEventListener("scroll", updateDropdownPosition, true);

    return () => {
      window.removeEventListener("resize", updateDropdownPosition);
      window.removeEventListener("scroll", updateDropdownPosition, true);
    };
  }, [isExpanded, isArabic]);

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      focusSearchInput();
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = isArabic ? "ar-SA" : "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      setQuery(transcript);
      setIsExpanded(true);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleCourseClick = (course) => {
    const searchValue = isArabic
      ? course.title?.ar || course.title?.en || ""
      : course.title?.en || course.title?.ar || "";

    navigate(`/courses?search=${encodeURIComponent(searchValue)}`);
    closeSearch();
  };

  const handlePopularSearch = (item) => {
    setQuery(item);
    focusSearchInput();
  };

  const pillSurfaceClass =
    "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[0_0_0_1px_color-mix(in_srgb,var(--primary)_18%,transparent),0_8px_24px_color-mix(in_srgb,var(--primary)_10%,transparent)]";

  const dropdownSurfaceClass =
    "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[0_20px_50px_rgba(0,0,0,0.24)]";

  const popularChips = POPULAR_SEARCHES?.[isArabic ? "ar" : "en"] || [];

  const renderSearchBar = (isMobile = false) => (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className={`
        ${
          isMobile
            ? "fixed inset-x-3 top-3 z-[10000] flex pointer-events-auto lg:hidden"
            : "hidden lg:flex"
        }
        h-11 items-center gap-2.5 rounded-full border
        px-3.5 transition-all duration-200
        focus-within:border-[var(--primary)]
        focus-within:ring-4
        focus-within:ring-[color-mix(in_srgb,var(--primary)_18%,transparent)]
        focus-within:shadow-[0_0_22px_color-mix(in_srgb,var(--aqua)_20%,transparent)]
        lg:w-64 xl:w-80
        ${isMobile ? "w-auto" : ""}
        ${pillSurfaceClass}
      `}
    >
      <SearchIcon
        size={18}
        strokeWidth={2}
        className={`shrink-0 ${
          isDark ? "text-[var(--aqua)]" : "text-[var(--primary)]"
        }`}
      />

      <input
        ref={isMobile ? mobileInputRef : desktopInputRef}
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onFocus={() => setIsExpanded(true)}
        placeholder={t.placeholder}
        className="
          min-w-0 flex-1 bg-transparent text-sm
          text-[var(--text-primary)] outline-none
          placeholder:text-[var(--text-secondary)]
        "
      />

      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            focusSearchInput();
          }}
          aria-label="Clear search"
          className="shrink-0 rounded-full p-1 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-secondary)] hover:text-[var(--text-primary)]"
        >
          <X size={15} />
        </button>
      )}

      <button
        type="button"
        onClick={handleVoiceSearch}
        aria-label={t.startVoice}
        className={`
          shrink-0 rounded-full p-1 transition-colors
          ${
            isListening
              ? "text-red-500"
              : "text-[var(--text-secondary)] hover:text-[var(--primary)]"
          }
        `}
      >
        <Mic size={17} />
      </button>

      {isMobile && (
        <button
          type="button"
          onClick={closeSearch}
          aria-label="Close search"
          className="shrink-0 rounded-full p-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );

  const renderDropdown = () => (
    <div
      ref={dropdownRef}
      dir={isArabic ? "rtl" : "ltr"}
      className={`
        fixed inset-x-3 top-[4.5rem] z-[10000] pointer-events-auto
        max-h-[75vh] overflow-y-auto rounded-3xl border
        lg:inset-x-auto lg:top-auto lg:w-[28rem]
        ${dropdownSurfaceClass}
      `}
      style={dropdownPosition}
    >
      <div className="p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            {query.trim() ? t.results : t.popular}
          </h3>

          <span className="text-xs text-[var(--text-secondary)]">
            {filteredCourses.length} {isArabic ? "دورات" : "courses"}
          </span>
        </div>

        {!query.trim() && popularChips.length > 0 && (
          <div className="mb-5">
            <p className="mb-2.5 px-1 text-xs font-medium text-[var(--text-secondary)]">
              {t.popularSearches}
            </p>

            <div className="flex flex-wrap gap-2">
              {popularChips.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handlePopularSearch(item)}
                  className="
                    rounded-full border border-[var(--border)]
                    bg-[var(--surface-secondary)] px-3 py-1.5
                    text-xs font-medium text-[var(--text-secondary)]
                    transition-all duration-200
                    hover:border-[var(--aqua)] hover:bg-[var(--aqua)]/10
                    hover:text-[var(--text-primary)]
                  "
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {filteredCourses.length > 0 ? (
          <div className="flex flex-col gap-1">
            {filteredCourses.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => handleCourseClick(course)}
                className="
                  group flex w-full items-center gap-3
                  rounded-2xl p-3 text-start
                  transition-colors duration-200
                  hover:bg-[var(--surface-secondary)]
                "
              >
                <div
                  className="
                    flex h-10 w-10 shrink-0 items-center
                    justify-center rounded-xl
                    bg-[var(--aqua)]/15 text-[var(--primary)]
                  "
                >
                  <BookOpen size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                    {course.title?.[isArabic ? "ar" : "en"]}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <span>{course.category?.[isArabic ? "ar" : "en"]}</span>
                    <span>•</span>
                    <span>{course.level?.[isArabic ? "ar" : "en"]}</span>
                  </div>
                </div>

                <ArrowUpRight
                  size={17}
                  className="
                    shrink-0 text-[var(--text-secondary)]
                    transition-transform duration-200
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    group-hover:text-[var(--primary)]
                  "
                />
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center py-8 text-center">
            <SearchIcon
              size={28}
              className="mb-3 text-[var(--text-secondary)]"
            />

            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {t.noResults}
            </p>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {t.tryAnother}
            </p>
          </div>
        )}

        <div className="mt-4 border-t border-[var(--border)] pt-3">
          <p className="text-center text-[11px] text-[var(--text-secondary)]">
            {t.keyboardHint}{" "}
            <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5">
              Ctrl
            </kbd>{" "}
            +{" "}
            <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5">
              K
            </kbd>
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      dir={isArabic ? "rtl" : "ltr"}
      className="relative flex items-center"
    >
      {/* Mobile Enlarged Search Icon */}
      {!isExpanded && (
        <button
          type="button"
          onClick={openSearch}
          aria-label={t.placeholder}
          aria-expanded={isExpanded}
          className={`
            flex h-9 w-9 items-center justify-center
            rounded-full border transition-all duration-200
            lg:hidden active:scale-95 sm:h-12 sm:w-12
            ${pillSurfaceClass}
            hover:border-[var(--primary)]
            hover:text-[var(--primary)]
          `}
        >
          <SearchIcon size={21} strokeWidth={2.1} />
        </button>
      )}

      {renderSearchBar()}

      {isExpanded &&
        createPortal(
          <div
            ref={mobileOverlayRef}
            className="fixed inset-0 z-[9998] pointer-events-none lg:contents"
          >
            <div
              className="absolute inset-0 z-0 bg-black/25 pointer-events-auto lg:hidden"
              onClick={closeSearch}
            />
            {renderSearchBar(true)}
            {renderDropdown()}
          </div>,
          document.body,
        )}
    </div>
  );
}