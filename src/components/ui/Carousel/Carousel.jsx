import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

// ---------------------------------------------------------------------------
// RTL-normalised scrollLeft
// Different browser engines report scrollLeft differently in RTL:
//   • Chrome/Safari: 0 at the logical start, goes negative toward the end
//   • Firefox: 0 at the logical start, goes positive toward the end (before ~2021)
//   • Modern Firefox / spec: same as Chrome (negative)
// We normalise everything to "distance from logical start" (always ≥ 0).
// ---------------------------------------------------------------------------
function getNormalisedScrollLeft(el, isRTL) {
  if (!isRTL) return el.scrollLeft;
  // scrollLeft in RTL can be negative (Chrome) or positive (older Firefox).
  // Math.abs gives us a distance that works for both.
  return Math.abs(el.scrollLeft);
}

function getMaxScrollLeft(el) {
  return el.scrollWidth - el.clientWidth;
}

// ---------------------------------------------------------------------------
// Detect user's motion preference
// ---------------------------------------------------------------------------
function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

export default function Carousel({
  children,
  dir = "ltr",
  className = "",
  itemClassName = "w-[min(84vw,340px)]",
  ariaLabel = "Carousel",
  previousLabel = "Previous",
  nextLabel = "Next",
  showControls = true,
}) {
  const trackRef = useRef(null);

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);

  const items = Children.toArray(children);
  const isRTL = dir === "rtl";

  // -------------------------------------------------------------------------
  // Recompute navigation availability from actual scroll geometry.
  // This fires on scroll, resize, and child mutations — the index-based
  // approach is fully replaced.
  // -------------------------------------------------------------------------
  const updateNavState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = getMaxScrollLeft(track);
    const overflow = maxScroll > 2; // 2px tolerance for sub-pixel rounding
    setHasOverflow(overflow);

    if (!overflow) {
      setCanPrev(false);
      setCanNext(false);
      return;
    }

    const current = getNormalisedScrollLeft(track, isRTL);
    setCanPrev(current > 2);
    setCanNext(current < maxScroll - 2);
  }, [isRTL]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateNavState();

    // Watch the track and every child for size changes.
    const ro = new ResizeObserver(() => updateNavState());
    ro.observe(track);
    Array.from(track.children).forEach((c) => ro.observe(c));

    return () => ro.disconnect();
  }, [updateNavState, items.length]);

  // -------------------------------------------------------------------------
  // Compute one card's scroll step: its rendered width + the gap after it.
  // Using getBoundingClientRect avoids fractional-pixel assumptions and works
  // at every breakpoint.
  // -------------------------------------------------------------------------
  const getCardStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.children.length) return 0;

    const cards = Array.from(track.children);
    if (cards.length === 0) return 0;

    const first = cards[0].getBoundingClientRect();
    const second = cards[1]?.getBoundingClientRect();

    if (second) {
      // Distance between the leading edges of adjacent cards = card + gap.
      return isRTL
        ? Math.abs(second.right - first.right)
        : Math.abs(second.left - first.left);
    }

    // Only one card — step by its width.
    return first.width;
  }, [isRTL]);

  // -------------------------------------------------------------------------
  // Arrow handlers — scroll by exactly one card step.
  // We use scrollBy() instead of scrollIntoView() to prevent vertical jumps.
  // -------------------------------------------------------------------------
  const handlePrevious = useCallback(
    (e) => {
      // Stop the event propagating so click handlers further up the DOM
      // (which might scroll the page) are not triggered.
      e?.preventDefault();
      const track = trackRef.current;
      if (!track) return;

      const step = getCardStep();
      const behavior = prefersReducedMotion() ? "instant" : "smooth";

      if (isRTL) {
        // In RTL, scrollLeft is negative in Chrome; moving "back" means less
        // negative (toward 0) so we scroll by a positive amount.
        track.scrollBy({ left: step, behavior });
      } else {
        track.scrollBy({ left: -step, behavior });
      }
    },
    [isRTL, getCardStep]
  );

  const handleNext = useCallback(
    (e) => {
      e?.preventDefault();
      const track = trackRef.current;
      if (!track) return;

      const step = getCardStep();
      const behavior = prefersReducedMotion() ? "instant" : "smooth";

      if (isRTL) {
        // In RTL, moving "forward" means more negative.
        track.scrollBy({ left: -step, behavior });
      } else {
        track.scrollBy({ left: step, behavior });
      }
    },
    [isRTL, getCardStep]
  );

  if (!items.length) return null;

  // -------------------------------------------------------------------------
  // Render
  // The wrapper uses overflow-visible so card box-shadows are never clipped.
  // The inner padding-y provides room for the hover lift + shadow.
  // The track itself hides overflow-x but shows overflow-y.
  // -------------------------------------------------------------------------
  return (
    <div
      dir={dir}
      className={`relative w-full ${className}`}
    >
      {/* Navigation arrows — rendered above the track, centered */}
      {showControls && hasOverflow && (
        <div className="mb-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={!canPrev}
            aria-label={previousLabel}
            className="
              flex size-10 items-center justify-center
              rounded-full border border-border
              bg-surface text-text-primary
              shadow-sm
              transition-all duration-200
              hover:border-primary hover:bg-primary hover:text-white
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-primary focus-visible:ring-offset-2
              disabled:pointer-events-none disabled:opacity-30
              sm:size-11
            "
          >
            {/* Logical direction: in RTL, the "back" arrow points right */}
            {isRTL ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canNext}
            aria-label={nextLabel}
            className="
              flex size-10 items-center justify-center
              rounded-full border border-border
              bg-surface text-text-primary
              shadow-sm
              transition-all duration-200
              hover:border-primary hover:bg-primary hover:text-white
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-primary focus-visible:ring-offset-2
              disabled:pointer-events-none disabled:opacity-30
              sm:size-11
            "
          >
            {isRTL ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      )}

      {/*
        Track wrapper: overflow-visible so shadows/lifts are not clipped.
        py-3 gives room for the 4px hover lift + shadow bloom.
      */}
      <div className="overflow-hidden py-3">
        <div
          ref={trackRef}
          role="region"
          aria-label={ariaLabel}
          tabIndex={0}
          onScroll={updateNavState}
          className="
            flex w-full items-stretch gap-5
            overflow-x-auto overflow-y-visible
            snap-x snap-mandatory
            overscroll-x-contain
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
          style={{
            /* scroll-behavior is set imperatively via scrollBy options
               so the CSS scroll-smooth doesn't interfere with
               prefers-reduced-motion handling */
            scrollBehavior: "auto",
          }}
        >
          {items.map((item, index) => (
            <div
              key={item.key ?? index}
              className={`shrink-0 snap-start ${itemClassName}`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
