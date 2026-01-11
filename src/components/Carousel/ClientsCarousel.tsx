"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";

const clients = [
  { name: "IIT INDORE", logo: "/clients/IIT INDORE.png" },
  { name: "IIT ROPAR", logo: "/clients/IIT ROPAR.png" },
  { name: "NIT ROURKELA", logo: "/clients/NIT ROURKELA.png" },
  { name: "SNU", logo: "/clients/SNU.png" },
  { name: "VIT AP", logo: "/clients/VIT.png" },
  { name: "IIT ROORKEE", logo: "/clients/IIT ROORKEE.png" },
  { name: "IIT BHU", logo: "/clients/IIT BHU.png" },
  { name: "SLM", logo: "/clients/SLM.png" },
  { name: "NIT WARANGAL", logo: "/clients/NIT WARANGAL.png" },
  { name: "IIT JODHPUR", logo: "/clients/IIT JODHPUR.png" },
  { name: "Ewarn System Pvt Ltd", logo: "/clients/EWARN.png" },
  { name: "lota Design & Innovation Pvt Ltd", logo: "/clients/LOTA.png" },
  { name: "Publiconn Digital Private", logo: "/clients/publicon.png" },
];

export default function ClientsCarousel() {
  return (
    <section
      id="clients"
      className="w-full bg-background pt-20 pb-12 relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-500/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/10 blur-[120px] rounded-full" />

      {/* Heading */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-surface-50 tracking-tight">
          Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-400">
            Clients
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto mt-4 rounded-full" />
      </div>

      {/* Carousel */}
      <div className="relative z-10">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={4}
          spaceBetween={40}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          speed={3000}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 20 },
            640: { slidesPerView: 3, spaceBetween: 30 },
            1024: { slidesPerView: 5, spaceBetween: 40 },
          }}
          className="px-6 py-4"
        >
          {clients.map((client, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center group">
                {/* Logo Box - Keep white for visibility of logos */}
                <div className="w-32 h-32 md:w-44 md:h-44 flex items-center justify-center rounded-2xl bg-white shadow-[0_0_20px_rgba(0,0,0,0.2)] border-2 border-transparent group-hover:border-brand-400 group-hover:shadow-[0_0_30px_rgba(14,165,233,0.3)] transition-all duration-300 p-4">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={150}
                    height={150}
                    className="object-contain w-full h-full filter group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Name */}
                <p className="mt-6 text-surface-400 text-sm md:text-base font-semibold group-hover:text-surface-50 transition-colors text-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {client.name}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
