import { useState, useMemo } from "react";
import { TESTIMONIALS } from "../../data/testimonials";
import type { Testimonial } from "../../data/testimonials";
import TestimonialCard from "../ui/TestimonialCard";
import "./ourTestimonial.css";
import HeaderSection from "../ui/HeaderSection";

const CARDS_PER_VIEW_DESKTOP = 3;

const OurTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const total: number = TESTIMONIALS.length;

  // On desktop we show 3 cards — max index = total - 3
  // On mobile we show 1 card — max index = total - 1
  // We use CSS to handle layout; JS only manages the index cap
  const maxIndex = useMemo(
    () => Math.max(0, total - CARDS_PER_VIEW_DESKTOP),
    [total]
  );

  const goPrev = (): void => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = (): void => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const isPrevDisabled: boolean = currentIndex === 0;
  const isNextDisabled: boolean = currentIndex === maxIndex;

  const ArrowPrev = (
    <button
      className="testimonials__arrow testimonials__arrow--prev"
      onClick={goPrev}
      disabled={isPrevDisabled}
      aria-label="Previous testimonial"
    >
      <img src="/public/assets/icons/left-arrow.svg" alt="" />
    </button>
  );

  const ArrowNext = (
    <button
      className="testimonials__arrow testimonials__arrow--next"
      onClick={goNext}
      disabled={isNextDisabled}
      aria-label="Next testimonial"
    >
      <img src="/public/assets/icons/right-arrow.svg" alt="" />
    </button>
  );

  return (
    <section className="testimonials">

      {/* ── Header ── */}
      <HeaderSection 
        badge="Their Happy Words 🤗"
        title="Our Testimonials"
        description="Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally."
      />

      {/* ── Slider ── */}
      <div className="testimonials__slider">
        {ArrowPrev}

        {/* Viewport */}
        <div className="testimonials__viewport">
          <div
            className="testimonials__track"
            style={{ "--index": currentIndex } as React.CSSProperties}
          >
            {TESTIMONIALS.map((testimonial: Testimonial) => (
              <div key={testimonial.id} className="testimonials__slide">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>

        {ArrowNext}
      </div>

      {/* ── Mobile bottom controls ── */}
      <div className="testimonials__mobile-controls">
        {ArrowPrev}
        {ArrowNext}
      </div>

    </section>
  );
};

export default OurTestimonials;