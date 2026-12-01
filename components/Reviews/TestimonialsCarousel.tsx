/*! Temlis · Portrait Photo Quote Slider · licensed to tmfp_luxdzobgxy3xz7fb · temlis.com/license */
// Domea family section, restyled to match this site.
"use client";

import { PointerEvent, useEffect, useRef, useState } from "react";
import { MdOutlineStar } from "react-icons/md";
import TestimonalsData from "../data/TestimonialsData";
import styles from "./TestimonialsCarousel.module.css";

// No motion on phones and tablets, or when the visitor asks for reduced motion.
const motionIsOff = () =>
  window.matchMedia("(width < 1024px), (prefers-reduced-motion: reduce)").matches;

const scrollBehavior = (): ScrollBehavior => (motionIsOff() ? "auto" : "smooth");

export default function TestimonialsCarousel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; left: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [ends, setEnds] = useState({ atStart: true, atEnd: false });

  // Anything still below the fold fades in the first time it scrolls into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || motionIsOff()) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.style.setProperty("--reveal-delay", `${order++ * 120}ms`);
          el.setAttribute("data-in", "");
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    items.forEach((el) => {
      el.setAttribute("data-armed", "");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      items.forEach((el) => {
        el.removeAttribute("data-armed");
        el.removeAttribute("data-in");
      });
    };
  }, []);

  const currentSlide = () => {
    const track = trackRef.current!;
    return Math.round(track.scrollLeft / track.clientWidth);
  };

  // Follows arrows, swipes and drags alike. The 2px allows for fractional scroll positions.
  const handleScroll = () => {
    const track = trackRef.current!;
    setActiveIndex(currentSlide());
    setEnds({
      atStart: track.scrollLeft <= 2,
      atEnd: track.scrollLeft >= track.scrollWidth - track.clientWidth - 2,
    });
  };

  // No wrapping: the scroll area itself stops at the first and last review.
  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: scrollBehavior() });
  };

  // Touch screens swipe natively; this adds dragging with a mouse.
  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    dragRef.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
    e.currentTarget.setAttribute("data-dragging", "");
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    e.currentTarget.scrollLeft = dragRef.current.left - (e.clientX - dragRef.current.x);
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    const index = currentSlide();
    e.currentTarget.removeAttribute("data-dragging");
    goTo(index);
  };

  return (
    <div ref={rootRef} className="flex w-full justify-center gap-6 lg:gap-10">
      {/* Photo beside the review (tablet and up), cross-fading with each slide */}
      <div
        data-reveal="image"
        className={`${styles.reveal} relative hidden shrink-0 md:block md:aspect-[312/476] md:w-[40%] lg:aspect-auto lg:min-h-119 lg:w-78`}
      >
        {TestimonalsData.map((review, i) => (
          <img
            key={review.id}
            src={review.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              i === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="relative flex min-w-0 flex-1 flex-col items-start gap-5 lg:flex-[0_1_39.75rem]">
        <div
          data-reveal="stars"
          role="img"
          aria-label="5 out of 5 stars"
          className={`${styles.reveal} inline-flex gap-2 rounded-3xl bg-white px-2 py-1 text-base text-[#FFC107]`}
        >
          <MdOutlineStar />
          <MdOutlineStar />
          <MdOutlineStar />
          <MdOutlineStar />
          <MdOutlineStar />
        </div>

        <div data-reveal className={`${styles.reveal} flex w-full flex-1`}>
          <div
            ref={trackRef}
            tabIndex={0}
            role="region"
            aria-label="Customer reviews"
            onScroll={handleScroll}
            onPointerDown={startDrag}
            onPointerMove={drag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={`${styles.track} flex w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain`}
          >
            {TestimonalsData.map((review) => (
              <figure
                key={review.id}
                // The 2px inset stops the next slide's letters showing at the edge
                className="flex w-full shrink-0 snap-start flex-col justify-start gap-8 px-0.5 md:justify-between md:gap-12"
              >
                <blockquote>
                  <p className="text-[28px] leading-none tracking-[-0.03em] sm:text-[32px] lg:text-[40px]">
                    “{review.description}”
                  </p>
                </blockquote>
                <img
                  src={review.image}
                  alt=""
                  draggable={false}
                  className="mt-auto mb-2 aspect-[3/4] w-full max-w-90 object-cover object-center md:hidden"
                />
                {/* Right padding leaves room for the arrows on the same line */}
                <figcaption className="flex min-h-11 items-end pr-28 pb-1 text-[20px] leading-tight tracking-[-0.05em] min-[480px]:text-[22px] md:text-[24px]">
                  {review.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Left & Right */}
        <div data-reveal className={`${styles.reveal} absolute right-0 bottom-0 flex gap-2`}>
          <ArrowButton
            label="Previous review"
            flip
            disabled={ends.atStart}
            onClick={() => goTo(currentSlide() - 1)}
          />
          <ArrowButton
            label="Next review"
            disabled={ends.atEnd}
            onClick={() => goTo(currentSlide() + 1)}
          />
        </div>
      </div>
    </div>
  );
}

interface ArrowButtonProps {
  label: string;
  flip?: boolean;
  disabled: boolean;
  onClick: () => void;
}

function ArrowButton({ label, flip = false, disabled, onClick }: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#980000] text-white transition-[background-color,opacity] duration-300 enabled:hover:bg-[#760000] disabled:cursor-default disabled:opacity-40"
    >
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
        className={flip ? "-scale-x-100" : undefined}
      >
        <path
          d="M3.333 8h9.334M8.667 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
