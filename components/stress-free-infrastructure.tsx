"use client";

import { useEffect, useRef, useState } from "react";

const benefits = [
  {
    title: "Reliable Foundation",
    description:
      "Fondasi infrastructure yang membantu menjaga workload tetap berjalan secara konsisten dan reliable.",
    color: "emerald",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-7 w-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3 19 6v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6l7-3Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9.5 12 1.7 1.7 3.5-3.5"
        />
      </svg>
    ),
  },
  {
    title: "Built to Scale",
    description:
      "Infrastructure yang dapat mengikuti pertumbuhan workload dan kebutuhan sistem tanpa menjadi batasan.",
    color: "sky",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-7 w-7"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 19V5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m7 15 4-4 3 2 5-6"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7h3v3" />
      </svg>
    ),
  },
  {
    title: "Secure by Design",
    description:
      "Security menjadi bagian dari fondasi sejak awal untuk membantu melindungi aset dan workload digital.",
    color: "emerald",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-7 w-7"
      >
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path strokeLinecap="round" d="M8 10V7a4 4 0 0 1 8 0v3" />
        <path strokeLinecap="round" d="M12 14v2" />
      </svg>
    ),
  },
];

export default function StressFreeInfrastructure() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stress-free"
      className="stress-free-section relative overflow-hidden bg-white py-20 lg:py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300/5 blur-3xl" />

      <div className="site-container relative">
        {/* Heading */}
        <div className="stress-free-heading mx-auto max-w-6xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-emerald-500" />

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
              Stress-Free Infrastructure
            </p>

            <span className="h-px w-8 bg-sky-400" />
          </div>

          <h2 className="text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-5xl lg:text-[3.6rem]">
            Infrastructure That Works.
            <br />
            So You{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
              Focus on What Matters.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            ARKNOVA membantu menangani fondasi cloud infrastructure agar
            aplikasi, data, dan workload dapat berjalan dengan reliable. Tim
            dapat fokus membangun produk tanpa terbebani kompleksitas
            infrastructure.
          </p>
        </div>

        {/* Infrastructure pillars */}
        <div className="relative mx-auto mt-16 max-w-6xl">
          {/* Connecting line */}
          <div
            className={`stress-free-line pointer-events-none absolute left-[16.66%] right-[16.66%] top-[56px] hidden h-[2px] md:block ${
              isVisible ? "stress-free-line-visible" : ""
            }`}
          />

          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {benefits.map((item, index) => {
              const position = index === 1 ? "center" : "side";

              return (
                <div
                  key={item.title}
                  className={`stress-free-pillar stress-free-${position} group relative text-center ${
                    isVisible ? "stress-free-visible" : ""
                  }`}
                >
                  {/* Ambient glow */}
                  <div
                    className={`pointer-events-none absolute left-1/2 top-2 h-28 w-28 -translate-x-1/2 rounded-full blur-2xl transition-all duration-500 group-hover:scale-125 ${
                      item.color === "emerald"
                        ? "bg-emerald-300/20"
                        : "bg-sky-300/20"
                    }`}
                  />

                  {/* Outer icon circle */}
                  <div
                    className={`relative z-10 mx-auto flex h-[112px] w-[112px] items-center justify-center rounded-full border-2 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.08)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_18px_45px_rgba(15,23,42,0.12)] ${
                      item.color === "emerald"
                        ? "border-emerald-200 group-hover:border-emerald-400"
                        : "border-sky-200 group-hover:border-sky-400"
                    }`}
                  >
                    {/* Inner icon circle */}
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-full border transition-all duration-500 group-hover:scale-110 ${
                        item.color === "emerald"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-500 group-hover:border-emerald-300 group-hover:bg-emerald-100"
                          : "border-sky-200 bg-sky-50 text-sky-400 group-hover:border-sky-300 group-hover:bg-sky-100"
                      }`}
                    >
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mt-8 text-xl font-bold tracking-tight text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
