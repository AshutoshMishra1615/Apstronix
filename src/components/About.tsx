"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Eye,
  Target,
  Bot,
  Cpu,
  Wifi,
  Plane,
  Radio,
  Leaf,
  FlaskConical,
  Microscope,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Simple fade-in for sections to ensure visibility
      const elements = gsap.utils.toArray([
        ".about-title",
        ".about-text",
        ".vm-container",
        ".expertise-container",
        ".closing-statement",
      ]);

      elements.forEach((el: any) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Simple stats counter
      const stats = gsap.utils.toArray(".stat-number");
      stats.forEach((stat: any) => {
        const endValue = parseInt(stat.innerText, 10);
        gsap.fromTo(
          stat,
          { innerText: 0 },
          {
            innerText: endValue,
            duration: 2,
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stat,
              start: "top 90%",
            },
            ease: "power1.out",
          }
        );
      });
    },
    { scope: container }
  );

  return (
    <section
      id="About"
      ref={container}
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-surface-900"
    >
      <div className="max-w-7xl mx-auto space-y-24 relative z-10">
        {/* === Header Section === */}
        <div className="text-center space-y-4 about-title">
          <div className="inline-block px-3 py-1 rounded-full border border-surface-800 bg-surface-900 text-surface-400 text-xs font-mono uppercase tracking-wider">
            WHO WE ARE
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-surface-50 tracking-tight">
            Innovating for the <br className="hidden md:block" />
            <span className="text-brand-500">Future of Industry</span>
          </h1>
        </div>

        {/* === Intro & Stats === */}
        <div className="grid lg:grid-cols-2 gap-16 items-start about-text">
          {/* Text Content */}
          <div className="space-y-6 text-surface-400 font-sans text-lg leading-relaxed">
            <p>
              <strong className="text-surface-50">
                Apstronics Technologies
              </strong>{" "}
              is an architect of the automated future. Incubated at{" "}
              <strong className="text-surface-50">FTBI, NIT Rourkela</strong>,
              we bridge the gap between theoretical research and practical
              industrial application.
            </p>
            <p>
              We specialize in{" "}
              <span className="text-surface-50 font-medium">
                Industrial Automation, IoT, and UAV Technologies
              </span>
              . Our solutions are designed to anticipate future challenges.
            </p>
            <p>
              Driven by the ethos of{" "}
              <strong className="text-brand-500">
                "Make in India, Innovate for the World"
              </strong>
              , we engineer robust, scalable systems that power industries,
              research institutes, and startups alike.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Years of Innovation", value: "5", suffix: "+" },
              { label: "Projects Delivered", value: "50", suffix: "+" },
              { label: "R&D Partners", value: "10", suffix: "+" },
              { label: "Team Strength", value: "25", suffix: "+" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-surface-900/30 border border-surface-800 p-6 rounded-xl hover:bg-surface-900 transition-colors"
              >
                <div className="text-4xl font-bold text-surface-50 mb-2">
                  <span className="stat-number">{stat.value}</span>
                  {stat.suffix}
                </div>
                <div className="text-xs text-surface-500 font-mono uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* === Vision & Mission (Split Cards) === */}
        <div className="grid md:grid-cols-2 gap-8 vm-container">
          {/* Vision */}
          <div className="p-8 sm:p-10 rounded-2xl border border-surface-800 bg-surface-900/20 hover:border-surface-700 transition-colors">
            <h3 className="text-2xl font-bold text-surface-50 mb-4 flex items-center gap-3">
              <Eye size={24} className="text-brand-500" />
              Our Vision
            </h3>
            <p className="text-surface-400 leading-relaxed font-sans">
              To be the global catalyst for industrial evolution, creating a
              world where intelligent systems empower human potential and
              redefine what is possible in automation and robotics.
            </p>
          </div>

          {/* Mission */}
          <div className="p-8 sm:p-10 rounded-2xl border border-surface-800 bg-surface-900/20 hover:border-surface-700 transition-colors">
            <h3 className="text-2xl font-bold text-surface-50 mb-4 flex items-center gap-3">
              <Target size={24} className="text-accent-500" />
              Our Mission
            </h3>
            <p className="text-surface-400 leading-relaxed font-sans">
              To deliver precision-engineered, cutting-edge technology solutions
              that solve complex industrial problems, while fostering a culture
              of continuous innovation and excellence in engineering.
            </p>
          </div>
        </div>

        {/* === Core Expertise Grid === */}
        <div className="expertise-container">
          <h2 className="text-3xl font-bold text-surface-50 mb-10 text-center">
            Core Expertise
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 expertise-grid">
            {[
              { name: "Industrial Automation", icon: <Bot size={24} /> },
              { name: "Embedded Systems", icon: <Cpu size={24} /> },
              { name: "IoT Solutions", icon: <Wifi size={24} /> },
              { name: "Drone Tech", icon: <Plane size={24} /> },
              { name: "Sensor Integration", icon: <Radio size={24} /> },
              { name: "Environ. Monitoring", icon: <Leaf size={24} /> },
              {
                name: "Photocatalytic Reactors",
                icon: <FlaskConical size={24} />,
              },
              { name: "R&D Prototyping", icon: <Microscope size={24} /> },
            ].map((item) => (
              <div
                key={item.name}
                className="bg-surface-900/20 border border-surface-800 p-6 rounded-xl hover:bg-surface-900 flex flex-col items-center justify-center gap-4 text-center h-40 transition-colors"
              >
                <span className="text-surface-400">{item.icon}</span>
                <span className="text-surface-300 font-medium font-sans text-sm">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* === Closing Statement === */}
        <div className="closing-statement text-center pt-10 border-t border-surface-800/50">
          <p className="text-surface-400 text-lg md:text-xl leading-relaxed font-sans max-w-4xl mx-auto">
            "From initial concept to full-scale deployment,{" "}
            <span className="text-surface-50 font-semibold">Apstronics</span>{" "}
            stands as your partner in technological transformation."
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
