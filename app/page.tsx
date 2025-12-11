"use client";

import { useState, useEffect, useRef } from "react";
import type { ReactNode, MouseEventHandler, FC } from "react";

type GoldButtonProps = {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const GoldButton: FC<GoldButtonProps> = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="relative px-10 py-4 bg-[#d4af37] text-white font-serif tracking-widest uppercase text-sm overflow-hidden group hover:shadow-2xl hover:shadow-[#d4af37]/40 transition-all duration-500 cursor-pointer"
  >
    <div className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out skew-x-12"></div>
    <span className="relative z-10 font-bold">{children}</span>
  </button>
);

type RevealDirection = "up" | "left" | "right";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  direction?: RevealDirection;
  className?: string;
};

const Reveal: FC<RevealProps> = ({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const translate =
    direction === "up"
      ? "translate-y-12"
      : direction === "left"
      ? "-translate-x-12"
      : "translate-x-12";

  return (
    <div
      ref={ref}
      className={`h-full transition-all duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0"
          : `opacity-0 ${translate}`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

type ArchCardProps = {
  number: string | number;
  title: string;
  desc: string;
};

const ArchCard: FC<ArchCardProps> = ({ number, title, desc }) => (
  <div className="relative h-full flex flex-col group p-8 pb-12 bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border-t-4 border-[#d4af37]">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#004d40] text-[#d4af37] flex items-center justify-center font-serif text-xl rounded-full border-2 border-white shadow-md z-10 group-hover:scale-110 transition-transform">
      {number}
    </div>
    <div className="mt-6 text-center flex-grow flex flex-col justify-start">
      <h3 className="font-serif text-2xl text-[#004d40] mb-4 min-h-[3rem] flex items-center justify-center">
        {title}
      </h3>
      <div className="w-12 h-0.5 bg-[#d4af37] mx-auto mb-6 transition-all duration-500 group-hover:w-24"></div>
      <p className="font-sans text-gray-600 text-sm leading-relaxed">{desc}</p>
    </div>
    <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#d4af37]/30"></div>
    <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#d4af37]/30"></div>
  </div>
);

type MashrabiyaPatternProps = {
  opacity?: number;
  className?: string;
};

const MashrabiyaPattern: FC<MashrabiyaPatternProps> = ({
  opacity = 0.05,
  className = "",
}) => (
  <div
    className={`absolute inset-0 pointer-events-none z-0 ${className}`}
    style={{
      opacity,
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30L30 0Z' fill='%23d4af37' fill-opacity='1'/%3E%3Cpath d='M30 5L55 30L30 55L5 30L30 5Z' fill='%23ffffff'/%3E%3C/svg%3E")`,
      backgroundSize: "60px 60px",
    }}
  />
);

const Navbar: FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-[#d4af37] rotate-45 flex items-center justify-center">
            <div className="w-8 h-8 border border-[#004d40] -rotate-45 flex items-center justify-center bg-[#004d40]">
              <span className="font-serif text-[#d4af37] font-bold">CX</span>
            </div>
          </div>
          <div
            className={`flex flex-col ${
              isScrolled ? "text-[#004d40]" : "text-white"
            } transition-colors`}
          >
            <span className="font-serif text-lg leading-none tracking-widest font-bold">
              LOYALTY
            </span>
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase opacity-80">
              Summit MENA
            </span>
          </div>
        </div>
        <div className="flex items-center">
          <button
            className={`border px-5 py-2 text-sm tracking-widest font-serif transition-colors whitespace-nowrap ${
              isScrolled
                ? "border-[#004d40] text-[#004d40] hover:bg-[#004d40] hover:text-white"
                : "border-white text-white hover:bg-white hover:text-[#004d40]"
            }`}
          >
            REGISTER
          </button>
        </div>
      </div>
    </nav>
  );
};

const Footer: FC = () => (
  <footer className="bg-[#1c1917] text-white pt-20 md:pt-24 pb-12 border-t-4 border-[#d4af37]">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
      <div>
        <span className="font-serif text-2xl font-bold tracking-widest block mb-6 text-[#d4af37]">
          CX & LOYALTY
        </span>
        <p className="font-sans text-gray-400 text-sm leading-relaxed max-w-xs">
          The MENA region's premier gathering for customer experience
          excellence.
        </p>
      </div>
      <div>
        <h4 className="font-serif text-[#d4af37] mb-6 tracking-widest text-sm">
          CONNECT
        </h4>
        <ul className="space-y-4 font-sans text-sm text-gray-400">
          <li>LinkedIn</li>
          <li>Twitter / X</li>
        </ul>
      </div>
      <div>
        <h4 className="font-serif text-[#d4af37] mb-6 tracking-widest text-sm">
          INQUIRIES
        </h4>
        <ul className="space-y-4 font-sans text-sm text-gray-400">
          <li>+971 4 243 4677</li>
          <li>info@verve-management.com</li>
        </ul>
      </div>
    </div>
    <div className="text-center pt-8 border-t border-white/10 font-sans text-[10px] text-gray-600 tracking-[0.2em] uppercase">
      © 2023 CX & Loyalty Summit MENA.
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fdfbf7]">
      <Navbar />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <header className="relative w-full h-screen md:h-[110vh] bg-[#004d40] overflow-hidden flex items-center justify-center">
          <MashrabiyaPattern opacity={0.04} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#004d40] via-transparent to-[#004d40]/90 z-10"></div>
          
          {/* STATIC GOLD BLOB - NO PULSE, RESPONSIVE */}
          <div className="absolute top-1/4 right-4 md:right-10 w-72 h-72 md:w-96 md:h-96 rounded-full bg-[#d4af37] opacity-15 blur-[100px] md:blur-[120px]" />

          <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
            <Reveal>
              <div className="inline-block border-b border-[#d4af37]/30 pb-4 mb-6">
                <p className="font-sans text-[#d4af37] tracking-[0.3em] uppercase text-xs md:text-sm font-medium">
                  The Ritz-Carlton • Dubai • Nov 1-2
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-8 drop-shadow-2xl">
                <span className="block text-2xl md:text-4xl font-light opacity-90 mb-4 tracking-wider">
                  The Future of
                </span>
                <span className="text-[#d4af37] font-bold pb-2 block">
                  Experience
                </span>
              </h1>
            </Reveal>

            <Reveal delay={400}>
              <p className="font-sans text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12 font-light">
                Where the region's visionaries convene to redefine the
                architecture of customer loyalty.
              </p>
            </Reveal>

            <Reveal delay={600}>
              <GoldButton>SECURE YOUR PRESENCE</GoldButton>
            </Reveal>
          </div>

          {/* ARCHED BOTTOM - FIXED & RESPONSIVE */}
          <div 
            className="absolute inset-x-0 bottom-0 h-32 md:h-48 bg-[#fdfbf7] z-20"
            style={{ clipPath: "ellipse(180% 65% at 50% 0%)" }}
          />
        </header>

        {/* VISION SECTION */}
        <section className="py-20 md:py-32 px-6 relative bg-[#fdfbf7]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <Reveal direction="left">
                <div className="relative z-10 border-[6px] border-white shadow-2xl overflow-hidden rounded-t-full h-96 md:h-[520px] lg:h-[560px] group">
                  <div className="w-full h-full bg-gradient-to-br from-[#d4af37] to-[#004d40] opacity-90 relative transition-transform duration-700 group-hover:scale-105">
                    <MashrabiyaPattern opacity={0.15} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="p-8 border border-white/30 text-center backdrop-blur-sm bg-white/5">
                        <h3 className="font-serif text-3xl text-white">
                          Vision <br /> 2023
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={200}>
                <h2 className="font-serif text-4xl md:text-5xl text-[#004d40] mb-8 leading-tight">
                  Crafting Legacies in <br />{" "}
                  <span className="text-[#d4af37] italic">The Digital Age</span>
                </h2>
                <div className="space-y-6 text-gray-600 font-sans text-lg leading-loose">
                  <p>
                    In a city built on the impossible, we gather to discuss the
                    tangible reality of customer expectations. CX is no longer
                    just a metric; it is the currency of the modern economy.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-[#d4af37]/20">
                  <div>
                    <span className="block font-serif text-4xl text-[#d4af37] mb-2">
                      87%
                    </span>
                    <span className="text-xs md:text-sm uppercase tracking-widest text-[#004d40] font-semibold">
                      Leaders Prioritize CX
                    </span>
                  </div>
                  <div>
                    <span className="block font-serif text-4xl text-[#d4af37] mb-2">
                      2/3
                    </span>
                    <span className="text-xs md:text-sm uppercase tracking-widest text-[#004d40] font-semibold">
                      Compete on Loyalty
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* AGENDA SECTION */}
        <section className="py-20 md:py-32 px-6 bg-[#f4f1ea] relative overflow-hidden">
          <MashrabiyaPattern opacity={0.03} />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16 md:mb-20">
              <Reveal>
                <span className="text-[#d4af37] font-serif italic text-xl block mb-2">
                  The Agenda
                </span>
                <h2 className="font-serif text-4xl md:text-5xl text-[#004d40]">
                  Pillars of Excellence
                </h2>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  title: "Hyper-Personalization",
                  desc: "Using AI to craft bespoke journeys for every individual.",
                },
                {
                  title: "The Loyalty Ecosystem",
                  desc: "Moving beyond points to create emotional resonance.",
                },
                {
                  title: "Digital Hospitality",
                  desc: "Translating warmth and care into binary code.",
                },
                {
                  title: "Predictive Analytics",
                  desc: "Anticipating needs before they are articulated.",
                },
                {
                  title: "Cultural Resonance",
                  desc: "Localizing global strategies for the MENA consumer.",
                },
                {
                  title: "Omnichannel Flow",
                  desc: "Seamless unity across physical and digital realms.",
                },
              ].map((topic, i) => (
                <Reveal key={topic.title} delay={i * 100}>
                  <ArchCard
                    number={`0${i + 1}`}
                    title={topic.title}
                    desc={topic.desc}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}