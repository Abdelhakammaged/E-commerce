"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    eyebrow: "Best Furniture For Your Castle....",
    title: "New Furniture Collection\nTrends in 2020",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est adipiscing in phasellus non in justo.",
    image: "/hero/chair.svg",
    imageAlt: "Pink velvet accent chair",
    badge: "50%\noff",
  },
  {
    eyebrow: "Unique Style For Your Home....",
    title: "Modern Living Room\nLooks in 2020",
    description:
      "Discover comfort and elegance with pieces designed to refresh your living space this season.",
    image: "/hero/chair.svg",
    imageAlt: "Accent chair",
    badge: "30%\noff",
  },
  {
    eyebrow: "Comfort Meets Design....",
    title: "Luxury Furniture\nMade For You",
    description:
      "Shop curated furniture that brings warmth, color, and personality into every room.",
    image: "/hero/chair.svg",
    imageAlt: "Luxury chair",
    badge: "20%\noff",
  },
] as const;

export function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <section className="relative overflow-hidden bg-[#F2F0FF]">
      <div className="relative mx-auto max-w-[1170px] px-4">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.title}
            className={`grid items-center gap-8 py-10 transition-opacity duration-500 lg:grid-cols-[0.7fr_1.1fr_1.2fr] lg:py-6 ${
              index === active
                ? "relative opacity-100"
                : "pointer-events-none absolute inset-x-4 top-0 opacity-0"
            }`}
            aria-hidden={index !== active}
          >
            <div className="relative hidden h-[420px] lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero/lamp.svg"
                alt=""
                className="absolute left-6 top-0 h-[380px] w-auto"
              />
              <span className="absolute bottom-16 left-8 h-2.5 w-2.5 rounded-full bg-[#FB2E86]" />
            </div>

            <div className="relative z-10 max-w-xl py-8 lg:py-16">
              <p className="text-[16px] font-bold text-[#FB2E86]">{slide.eyebrow}</p>
              <h1 className="mt-3 whitespace-pre-line text-[32px] font-bold leading-[1.15] tracking-tight text-[#151875] sm:text-[42px] lg:text-[48px]">
                {slide.title}
              </h1>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-[#8A8FB9]">
                {slide.description}
              </p>
              <Link
                href="/products"
                tabIndex={index === active ? 0 : -1}
                className="mt-7 inline-flex bg-[#FB2E86] px-9 py-3 text-[16px] font-semibold text-white"
              >
                Shop Now
              </Link>
            </div>

            <div className="relative mx-auto flex min-h-[360px] w-full max-w-[520px] items-center justify-center pb-10 lg:min-h-[480px]">
              <div className="absolute h-[320px] w-[320px] rounded-full bg-[#EEE6FF] sm:h-[400px] sm:w-[400px]" />
              <div className="absolute h-[280px] w-[280px] rounded-full bg-[#F4EEFF] sm:h-[350px] sm:w-[350px]" />
              <div className="absolute right-4 top-8 flex h-[92px] w-[92px] rotate-12 items-center justify-center rounded-[42%_58%_48%_52%] bg-[#00C1FE] text-center text-[20px] font-bold leading-6 whitespace-pre-line text-white sm:right-8 sm:top-12">
                {slide.badge}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="relative z-10 w-[88%] max-w-[430px]"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 pb-6" role="tablist" aria-label="Hero slides">
        {SLIDES.map((slide, index) => {
          const isActive = index === active;
          return (
            <button
              key={slide.title}
              type="button"
              role="tab"
              aria-label={`Slide ${index + 1}`}
              aria-selected={isActive}
              onClick={() => setActive(index)}
              className={`h-2.5 w-2.5 rotate-45 transition-colors ${
                isActive
                  ? "bg-[#FB2E86]"
                  : "border border-[#FB2E86] bg-transparent hover:bg-[#FB2E86]/30"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
