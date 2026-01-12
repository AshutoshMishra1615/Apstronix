"use client";

import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { SwiperRef } from "swiper/react";

import {
  ScreenViewContainer,
  SliderContainer,
  Wrapper,
} from "./Carousel.styles";

import { LeftArrowButton, RightArrowButton } from "./ArrowButton";

import "swiper/css";

interface SwiperCarouselProps {
  mapFunction: (() => React.ReactNode[]) | React.ReactNode[];
  mobileViewClassName?: string;
  desktopViewClassname?: string;
  onIndexChange?: (index: number) => void;

  // ⭐ ADD THIS LINE (FIXES YOUR BUILD ERROR)
  isEventSection?: boolean;
}

export const SwiperCarousel: React.FC<SwiperCarouselProps> = ({
  mapFunction,
  mobileViewClassName,
  desktopViewClassname,
  onIndexChange,
  isEventSection, // ⭐ accept the new prop
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const swiperRef = useRef<SwiperRef | null>(null);

  useEffect(() => {
    const updateSize = () => setIsMobile(window.innerWidth < 768);
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleNext = () => swiperRef.current?.swiper?.slideNext();
  const handlePrev = () => swiperRef.current?.swiper?.slidePrev();

  const slides =
    typeof mapFunction === "function"
      ? mapFunction()
      : (mapFunction as React.ReactNode[]);

  return (
    <Wrapper>
      <ScreenViewContainer>
        {/* Desktop arrows */}
        <div className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20">
          <LeftArrowButton onClick={handlePrev} />
        </div>

        <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20">
          <RightArrowButton onClick={handleNext} />
        </div>

        {/* Mobile arrows removed as requested */}
        {/* <div className="flex md:hidden justify-between w-full px-6 mb-2 mt-2">
          <LeftArrowButton onClick={handlePrev} />
          <RightArrowButton onClick={handleNext} />
        </div> */}

        <SliderContainer>
          <Swiper
            ref={swiperRef}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            modules={[Autoplay]}
            centeredSlides={true}
            loop={true}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 10 },
              360: { slidesPerView: 1, spaceBetween: 12 },
              390: { slidesPerView: 1, spaceBetween: 15 },
              425: { slidesPerView: 1, spaceBetween: 20 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              768: { slidesPerView: 3, spaceBetween: 30 },
            }}
            className={`${
              (isMobile ? mobileViewClassName : desktopViewClassname) || ""
            } !py-12`}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>{slide}</SwiperSlide>
            ))}
          </Swiper>
        </SliderContainer>
      </ScreenViewContainer>
    </Wrapper>
  );
};
