"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroItems = [
  {
    title: "Cloud Infrastructure",
    color: "emerald",
  },
  {
    title: "Cloud Compute",
    color: "sky",
  },
  {
    title: "Cloud Storage",
    color: "emerald",
  },
  {
    title: "Networking",
    color: "sky",
  },
  {
    title: "Data Protection",
    color: "emerald",
  },
  {
    title: "Security",
    color: "sky",
  },
  {
    title: "AI Infrastructure",
    color: "emerald",
  },
  {
    title: "Kubernetes",
    color: "sky",
  },
];

export default function Hero() {
  const fullText = "What's Next.";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    let deleting = false;
    let timeout: NodeJS.Timeout;

    const type = () => {
      if (!deleting) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;

        if (index === fullText.length) {
          deleting = true;

          timeout = setTimeout(type, 2200);
          return;
        }

        timeout = setTimeout(type, 90);
      } else {
        setDisplayText(fullText.slice(0, index - 1));
        index--;

        if (index === 0) {
          deleting = false;

          timeout = setTimeout(type, 500);
          return;
        }

        timeout = setTimeout(type, 55);
      }
    };

    timeout = setTimeout(type, 700);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section
      id="home"
      className="relative mt-16 min-h-[calc(100vh-160px)] overflow-hidden bg-slate-50 py-6 lg:py-8"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />

      <div className="site-container">
        {/* Main Hero Content */}
        <div className="relative grid min-h-[calc(100vh-240px)] -translate-y-6 items-center gap-10 lg:-translate-y-8 lg:grid-cols-2 lg:gap-16">
          {/* LEFT - Hero Text */}
          <div className="relative z-10 max-w-xl">
            {/* Heading */}
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl lg:text-[4.15rem]">
              Infrastructure
              <br />
              for{" "}
              <span className="inline-block bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
                {displayText}
                <span className="ml-1 inline-block animate-pulse text-emerald-500">
                  |
                </span>
              </span>
            </h1>

            {/* Tagline */}
            <p className="mt-6 text-xl font-semibold leading-8 text-gray-800 sm:text-2xl">
              Protect What Matters.{" "}
              <br className="sm:hidden" />
              Build What&apos;s Next.
            </p>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              ARKNOVA menyediakan fondasi cloud infrastructure yang aman,
              reliable, dan scalable untuk membantu melindungi aset digital
              dan mendukung perkembangan teknologi masa depan.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="group inline-flex items-center rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-xl"
              >
                Explore ARKNOVA
                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#what-we-enable"
                className="inline-flex items-center rounded-full border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-600"
              >
                What We Enable
              </a>
            </div>
          </div>

          {/* RIGHT - Cloud Infrastructure Visual */}
          <div className="relative flex min-h-[360px] items-center justify-center lg:min-h-[430px] lg:translate-x-24">
            {/* Soft Glow */}
            <div className="hero-glow absolute h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl sm:h-96 sm:w-96" />

            {/* Cloud Infrastructure Illustration */}
            <div className="hero-illustration relative z-10 flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px]">
              <Image
                src="/cloud-infrastructure.png"
                alt="Cloud Infrastructure Illustration"
                width={800}
                height={800}
                priority
                quality={100}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>

            {/* Bottom Label */}
            <div className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 rounded-2xl border border-white/80 bg-white/80 px-5 py-3 shadow-lg backdrop-blur-md">
              <p className="whitespace-nowrap text-center text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
                Secure · Reliable · Scalable
              </p>
            </div>
          </div>
        </div>

        {/* Moving Infrastructure Tags */}
        <div className="relative -mt-2 overflow-hidden border-t border-gray-200/70 pt-6 pb-3">
          <div className="hero-marquee flex w-max items-center">
            {/* First Set */}
            <div className="flex items-center gap-6 pr-6">
              {heroItems.map((item) => (
                <div
                  key={`first-${item.title}`}
                  className="flex shrink-0 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 shadow-sm"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.color === "emerald"
                        ? "bg-emerald-500"
                        : "bg-sky-400"
                    }`}
                  />

                  <span className="whitespace-nowrap text-sm font-medium text-gray-600">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>

            {/* Duplicate Set for Infinite Loop */}
            <div className="flex items-center gap-6 pr-6">
              {heroItems.map((item) => (
                <div
                  key={`second-${item.title}`}
                  className="flex shrink-0 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 shadow-sm"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.color === "emerald"
                        ? "bg-emerald-500"
                        : "bg-sky-400"
                    }`}
                  />

                  <span className="whitespace-nowrap text-sm font-medium text-gray-600">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}