"use client";

import React from "react";

function ShopPage() {
  return (
    <main className="bg-background min-h-screen text-surface-50 flex flex-col justify-between relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

      {/* Main Content */}
      <div className="flex-grow flex flex-col items-center justify-center relative z-10 px-4">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-wide text-center font-poppins">
          {"COMING SOON...".split("").map((char, index) => (
            <span
              key={index}
              className="inline-block animate-wave text-surface-50"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        <p className="mt-8 text-lg sm:text-xl text-surface-400 font-light max-w-2xl text-center">
          We are crafting an experience worth waiting for.
        </p>

        <style jsx>{`
          @keyframes wave {
            0%,
            100% {
              transform: translateY(0px);
              color: #020617;
            }
            50% {
              transform: translateY(-20px);
              color: #0ea5e9; /* brand-500 */
              text-shadow: 0 0 20px rgba(14, 165, 233, 0.5);
            }
          }

          .animate-wave {
            animation: wave 2s ease-in-out infinite;
          }
        `}</style>
      </div>
    </main>
  );
}

export default ShopPage;
