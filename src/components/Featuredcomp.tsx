"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react"; // Assuming SwiperCarousel wrapper usage needs checking, but if imported, use it.

import { events } from "@/config/mainEvents/mainEvents";
import RulebookButton from "@/components/ui/RulebookButton";
import { SwiperCarousel } from "@/components/Carousel/Carousel";

// Define simpler font references if fonts aren't globally applied yet, or rely on global CSS
const neue = { className: "font-sans" }; // Fallback to sans
const spaceGrotesk = { className: "font-mono" };

type EventType = (typeof events)[number];

const borderGradient = "bg-surface-800 border border-surface-700";

const shadowCurrent = "shadow-lg"; // Brand color shadow (Sky-500)

const textLight = "text-surface-50";
const textSoft = "text-surface-400";

const EventCard = ({ event }: { event: EventType }) => (
  <motion.div className="flex flex-col items-center">
    <motion.div
      className={`h-[460px] sm:h-[500px] w-full rounded-[44px] ${borderGradient} p-[1px] ${shadowCurrent}
      transition-all duration-300`}
      whileHover={{
        boxShadow: "0 20px 50px rgba(14,165,233,0.25)",
      }}
    >
      <div className="relative w-full h-full rounded-[43px] overflow-hidden bg-surface-900 shadow-inner">
        <Image
          src={event.image}
          alt={event.name}
          fill
          className="object-cover opacity-90 hover:opacity-100 transition-opacity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
      </div>
    </motion.div>
  </motion.div>
);

const EventDetails = ({
  event,
  currentIndex,
}: {
  event: EventType;
  currentIndex: number;
}) => (
  <>
    {/* Desktop */}
    <div className="hidden lg:block">
      <motion.div
        key={`details-${currentIndex}`}
        className="relative z-10 max-w-7xl mx-auto px-8 flex items-start gap-16"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex-1 pt-12">
          <h2
            className={`${textLight} text-left text-6xl font-bold uppercase mb-8 tracking-wider`}
          >
            {event.name}
          </h2>

          {!event.description.includes("Lorem ipsum") && (
            <p className={`${textSoft} text-justify text-lg leading-relaxed`}>
              {event.description}
            </p>
          )}

          {!event.rulebook.includes("example.com") && (
            <Link href={event.rulebook}>
              <div className="mt-8 flex justify-start">
                <RulebookButton size="md" />
              </div>
            </Link>
          )}
        </div>

        {/* Side image card */}
        <motion.div
          className={`flex-shrink-0 w-[350px] h-[500px] rounded-[44px] ${borderGradient} p-[1px] ${shadowCurrent}`}
        >
          <div className="relative w-full h-full rounded-[43px] overflow-hidden bg-surface-900 shadow-inner">
            <Image
              src={event.image}
              alt={event.name}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>

    {/* Tablet */}
    <div className="hidden sm:block lg:hidden">
      <motion.div
        key={`details-tablet-${currentIndex}`}
        className="relative z-10 max-w-6xl mx-auto px-6 flex items-start gap-8"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex-1">
          <h2
            className={`${textLight} text-center text-4xl font-bold uppercase mb-6 tracking-wider`}
          >
            {event.name}
          </h2>

          {!event.description.includes("Lorem ipsum") && (
            <p className={`${textSoft} text-justify text-lg leading-relaxed`}>
              {event.description}
            </p>
          )}

          {!event.rulebook.includes("example.com") && (
            <Link href={event.rulebook}>
              <div className="mt-6 flex justify-center">
                <RulebookButton size="md" />
              </div>
            </Link>
          )}
        </div>

        <motion.div
          className={`flex-shrink-0 w-[280px] h-[400px] rounded-[44px] ${borderGradient} p-[1px] shadow-lg`}
        >
          <div className="relative w-full h-full rounded-[43px] overflow-hidden bg-surface-900 shadow-inner">
            <Image
              src={event.image}
              alt={event.name}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>

    {/* Mobile */}
    <div className="sm:hidden">
      <motion.div
        key={`details-mobile-${currentIndex}`}
        className="relative z-10 max-w-md mx-auto px-6 flex flex-col items-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className={`w-full max-w-[240px] aspect-[3/4] rounded-2xl ${borderGradient}
          p-[1px] shadow-md`}
        >
          <div className="relative w-full h-full rounded-2xl overflow-hidden bg-surface-900 shadow-inner">
            <Image
              src={event.image}
              alt={event.name}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="w-full max-w-[280px] text-center space-y-3">
          <h2
            className={`${textLight} text-2xl font-bold uppercase tracking-wide`}
          >
            {event.name}
          </h2>

          {!event.description.includes("Lorem ipsum") && (
            <p className={`${textSoft} text-justify text-lg leading-relaxed`}>
              {event.description}
            </p>
          )}

          {!event.rulebook.includes("example.com") && (
            <Link href={event.rulebook}>
              <div className="mt-4 flex justify-center">
                <RulebookButton size="md" />
              </div>
            </Link>
          )}
        </div>
      </motion.div>
    </div>
  </>
);

const FlagEvent = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderSlides = () =>
    events.map((event) => (
      <Link key={event.id} href={`/products/${event.id}`}>
        <div className="w-full max-w-[350px] mx-auto cursor-pointer">
          <EventCard event={event} />
        </div>
      </Link>
    ));

  return (
    <div className="min-h-screen bg-transparent relative">
      <div className="absolute inset-0 bg-background -z-20" />
      {/* Mesh Gradient Background */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-900/10 blur-[100px] rounded-full -z-10" />
      <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-[0.03] -z-10" />

      <div className="relative overflow-hidden">
        <motion.div
          className="my-16 flex justify-center items-center z-10"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className={`${textLight} px-5 font-semibold text-center uppercase text-[28px] sm:text-[35px] md:text-[80px] tracking-tight`}
          >
            <span className="text-brand-500">Featured</span> Products
          </motion.h1>
        </motion.div>

        <div className="relative px-4 mb-10 lg:mb-20 z-10">
          <SwiperCarousel
            mapFunction={renderSlides}
            desktopViewClassname="pb-12 mySwiper "
            mobileViewClassName="pb-8 mySwiper2 "
            onIndexChange={setCurrentIndex}
            isEventSection
          />
        </div>
      </div>

      <div className="pt-2 pb-24 relative">
        <EventDetails
          event={events[currentIndex]}
          currentIndex={currentIndex}
        />
      </div>
    </div>
  );
};

export default FlagEvent;
