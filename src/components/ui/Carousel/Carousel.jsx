
import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "../../common/Button/Button";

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

  const [activeIndex, setActiveIndex] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(false);

  const items = Children.toArray(children);
  const isRTL = dir === "rtl";

  // Update active card and check whether scrolling is possible.
  const updateCarousel = useCallback(() => {
    const track = trackRef.current;

    if (!track || !items.length) return;

    const cards = Array.from(track.children);
    const trackRect = track.getBoundingClientRect();

    const overflow = track.scrollWidth > track.clientWidth + 2;

    setHasOverflow(overflow);

    let closestIndex = 0;
    let smallestDistance = Infinity;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();

      const distance = isRTL
        ? Math.abs(trackRect.right - rect.right)
        : Math.abs(rect.left - trackRect.left);

      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, [isRTL, items.length]);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    updateCarousel();

    const observer = new ResizeObserver(() => {
      updateCarousel();
    });

    observer.observe(track);

    Array.from(track.children).forEach((card) => {
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [updateCarousel]);

  // Move directly to the requested card.
  const scrollToIndex = (index) => {
    const track = trackRef.current;
    const target = track?.children[index];

    if (!track || !target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  const handlePrevious = () => {
    if (activeIndex > 0) {
      scrollToIndex(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < items.length - 1) {
      scrollToIndex(activeIndex + 1);
    }
  };

  if (!items.length) return null;

  const canPrevious = hasOverflow && activeIndex > 0;
  const canNext = hasOverflow && activeIndex < items.length - 1;

  return (
    <div
      dir={dir}
      className={`relative w-full ${className}`}
    >
      <div className="relative px-10 sm:px-12">

        {/* Previous Arrow */}
        {showControls && (
          <Button
            type="button"
            onClick={handlePrevious}
            disabled={!canPrevious}
            aria-label={previousLabel}
            className="
              !absolute start-0 top-1/2 z-20
              !-translate-y-1/2
              !flex !size-9 !items-center !justify-center
              !rounded-full !border !border-border
              !bg-surface !text-text-primary
              !p-0 shadow-md
              transition-all duration-200
              hover:!border-primary hover:!bg-primary
              hover:!text-white
              disabled:!pointer-events-none
              disabled:!opacity-30
              sm:!size-11
            "
          >
            {isRTL ? (
              <ChevronRight size={20} />
            ) : (
              <ChevronLeft size={20} />
            )}
          </Button>
        )}

        {/* Next Arrow */}
        {showControls && (
          <Button
            type="button"
            onClick={handleNext}
            disabled={!canNext}
            aria-label={nextLabel}
            className="
              !absolute end-0 top-1/2 z-20
              !-translate-y-1/2
              !flex !size-9 !items-center !justify-center
              !rounded-full !border !border-border
              !bg-surface !text-text-primary
              !p-0 shadow-md
              transition-all duration-200
              hover:!border-primary hover:!bg-primary
              hover:!text-white
              disabled:!pointer-events-none
              disabled:!opacity-30
              sm:!size-11
            "
          >
            {isRTL ? (
              <ChevronLeft size={20} />
            ) : (
              <ChevronRight size={20} />
            )}
          </Button>
        )}

        {/* Carousel Content */}
        <div
          ref={trackRef}
          role="region"
          aria-label={ariaLabel}
          tabIndex={0}
          onScroll={updateCarousel}
          className="
            flex w-full items-stretch gap-5
            overflow-x-auto overflow-y-hidden
            snap-x snap-mandatory
            scroll-smooth overscroll-x-contain
            pb-6
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {items.map((item, index) => (
            <div
              key={item.key ?? index}
              className={`
                shrink-0 snap-start
                ${itemClassName}
              `}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
