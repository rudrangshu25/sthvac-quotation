"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

// This is a new component for the navigation buttons
interface PrevButtonProps {
  enabled: boolean;
  onClick: () => void;
}

const PrevButton: React.FC<PrevButtonProps> = (props) => {
  const { enabled, onClick } = props;
  return (
    <button
      className="embla__button embla__button--prev absolute top-1/2 -translate-y-1/2 left-0 md:-left-6 z-10 bg-white rounded-full p-2 shadow-md disabled:opacity-50 transition"
      onClick={onClick}
      disabled={!enabled}
      aria-label="Previous review"
    >
      <ChevronLeft className="h-6 w-6 text-gray-700" />
    </button>
  );
};

interface NextButtonProps {
  enabled: boolean;
  onClick: () => void;
}

const NextButton: React.FC<NextButtonProps> = (props) => {
  const { enabled, onClick } = props;
  return (
    <button
      className="embla__button embla__button--next absolute top-1/2 -translate-y-1/2 right-0 md:-right-6 z-10 bg-white rounded-full p-2 shadow-md disabled:opacity-50 transition"
      onClick={onClick}
      disabled={!enabled}
      aria-label="Next review"
    >
      <ChevronRight className="h-6 w-6 text-gray-700" />
    </button>
  );
};

// This is a new component for the pagination dots
interface DotButtonProps {
  selected: boolean;
  onClick: () => void;
}

const DotButton: React.FC<DotButtonProps> = (props) => {
  const { selected, onClick } = props;
  return (
    <button
      className={`embla__dot h-2 w-2 rounded-full transition-all duration-300 ${
        selected ? "w-4 bg-gray-800" : "bg-gray-300"
      }`}
      type="button"
      onClick={onClick}
      aria-label="Go to review slide"
    />
  );
};

const ReviewsSection = () => {
  // --- Updated Review Data to match the new design ---
  const reviews = [
    {
      name: "Ajit Rajwar",
      avatarInitial: "A",
      rating: 5,
      text: "Left a 5-star rating. Excellent!",
      timestamp: "10 months ago",
      source: "Google",
      verified: true,
    },
    {
      name: "Santu Mondal",
      avatarInitial: "S",
      rating: 5,
      text: "I am working more then 3 year Best company to work support and learning.",
      timestamp: "10 months ago",
      source: "Google",
      verified: true,
    },
    {
      name: "Sudip Bala",
      avatarInitial: "S",
      rating: 5,
      text: "Left a 5-star rating. Excellent!",
      timestamp: "10 months ago",
      source: "Google",
      verified: true,
    },
    {
      name: "Rajiv Bajaj",
      avatarInitial: "R",
      rating: 5,
      text: "Very knowledgeable and reliable. I have used and am using them for my AHU...",
      timestamp: "11 months ago",
      source: "Google",
      verified: true,
    },
    {
      name: "Priya Kapoor",
      avatarInitial: "P",
      rating: 4,
      text: "Very responsive and affordable. Their technicians quickly identified and fixed the issue with my AC.",
      timestamp: "1 year ago",
      source: "Google",
      verified: true,
    },
  ];

  // --- Embla Carousel Setup ---
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );
  interface ScrollToCallback {
    (index: number): void;
  }

  const scrollTo: ScrollToCallback = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, setScrollSnaps, onSelect]);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* --- Header --- */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          We pride ourselves on delivering exceptional service. Here’s what our
          clients are saying about their experience with us on Google.
        </p>

        {/* --- Carousel --- */}
        <div className="relative">
          <div className="embla" ref={emblaRef}>
            <div className="embla__container">
              {reviews.map((review, index) => (
                <div className="embla__slide" key={index}>
                  <div className="bg-white shadow-md rounded-xl p-6 text-left h-full flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
                    <div>
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xl">
                          {review.avatarInitial}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-gray-900">
                              {review.name}
                            </p>
                            {review.verified && (
                              <CheckCircle
                                size={16}
                                className="text-blue-500 fill-blue-100"
                              />
                            )}
                          </div>
                          <p className="text-xs text-gray-500">
                            {review.timestamp} on{" "}
                            <a
                              href="#"
                              className="font-medium text-blue-600 hover:underline"
                            >
                              {review.source}
                            </a>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 mb-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={18}
                            className={
                              i < review.rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300 fill-gray-300"
                            }
                          />
                        ))}
                      </div>

                      <p className="text-gray-700 italic">“{review.text}”</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <PrevButton onClick={scrollPrev} enabled={prevBtnEnabled} />
          <NextButton onClick={scrollNext} enabled={nextBtnEnabled} />
        </div>

        {/* --- Dots Navigation --- */}
        <div className="embla__dots flex justify-center gap-2 mt-8">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              selected={index === selectedIndex}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
