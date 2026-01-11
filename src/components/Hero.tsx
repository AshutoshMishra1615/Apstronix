"use client";

import React, { useRef } from "react";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Initial State
      gsap.set([titleRef.current, subtitleRef.current, buttonsRef.current], {
        y: 30,
        opacity: 0,
      });
      gsap.set(badgeRef.current, { y: -20, opacity: 0 });

      // Animation Sequence
      tl.to(badgeRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
      })
        .to(
          titleRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 1,
          },
          "-=0.4"
        )
        .to(
          subtitleRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          "-=0.6"
        )
        .to(
          buttonsRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          "-=0.6"
        );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative h-screen min-h-[800px] flex flex-col items-center justify-center overflow-hidden bg-background"
    >
      {/* Background with IoT Gradient, Grid & AI Image */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <img
          src="/Hero_Assests/background.jpg"
          alt="Industrial Automation Background"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.15] mix-blend-luminosity"
        />
        <div className="absolute inset-0 hero-gradient mix-blend-multiply" />
        <div className="hero-bg-pattern absolute inset-0 bg-grid-pattern opacity-60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-800 border border-surface-700 text-xs font-medium text-brand-700 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Next-Gen Industrial Automation
        </div>

        {/* Heading */}
        <h1
          ref={titleRef}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-surface-50 mb-8 leading-[0.9]"
        >
          Build The <br />
          <span className="text-brand-500">Impossible.</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl md:text-2xl font-light text-surface-200 max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Apstronix pioneers{" "}
          <span className="text-surface-50 font-medium">Deep-Tech</span>{" "}
          solutions in Embedded Systems & IoT, turning complex industrial
          challenges into elegant innovations.
        </p>

        {/* Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
        >
          <button
            onClick={scrollToProducts}
            className="px-8 py-4 bg-brand-500 text-white font-semibold text-lg rounded-full hover:bg-brand-600 shadow-lg shadow-brand-500/25 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Explore Solutions
          </button>

          <a
            href="/contact"
            className="px-8 py-4 bg-transparent border border-surface-200 text-surface-100 font-medium text-lg rounded-full hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50/50 transition-colors duration-200 flex items-center gap-2"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
