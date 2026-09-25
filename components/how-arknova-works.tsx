"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Memetakan kebutuhan workload, application, dan infrastructure.",
    color: "emerald",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-5 w-5"
      >
        <circle cx="11" cy="11" r="6" />
        <path strokeLinecap="round" d="m16 16 4 4" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Protect",
    description:
      "Menyiapkan fondasi dan security layer untuk menjaga data serta sistem.",
    color: "sky",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3 19 6v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6l7-3Z"
        />
        <path strokeLinecap="round" d="m9.5 12 1.7 1.7 3.5-3.5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Enable",
    description: "Menyediakan resource dan services yang dibutuhkan aplikasi.",
    color: "emerald",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-5 w-5"
      >
        <path strokeLinecap="round" d="M12 3v18" />
        <path strokeLinecap="round" d="M5 10h14" />
        <path strokeLinecap="round" d="m8 7-3 3 3 3" />
        <path strokeLinecap="round" d="m16 7 3 3-3 3" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Scale",
    description:
      "Menyesuaikan infrastructure ketika workload dan kebutuhan bertambah.",
    color: "sky",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-5 w-5"
      >
        <path strokeLinecap="round" d="M4 19V5" />
        <path strokeLinecap="round" d="M4 19h16" />
        <path strokeLinecap="round" d="m7 15 4-4 3 2 5-6" />
        <path strokeLinecap="round" d="M16 7h3v3" />
      </svg>
    ),
  },
];

export default function HowArknovaWorks() {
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
        threshold: 0.2,
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-arknova-works"
      className="how-arknova-section relative overflow-hidden bg-white pt-8 pb-20 lg:pt-10 lg:pb-24"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-sky-300/10 blur-3xl" />

      <div className="pointer-events-none absolute -left-40 top-[30%] h-[360px] w-[360px] rounded-full bg-emerald-300/5 blur-3xl" />

      <div className="site-container relative">
        <div
          className={`grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 ${
            isVisible ? "how-arknova-visible" : ""
          }`}
        >
          {/* =========================================
              LEFT SIDE
          ========================================= */}
          <div className="how-arknova-intro lg:-translate-y-5 lg:sticky lg:top-28">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-emerald-500" />

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
                How ARKNOVA Works
              </p>
            </div>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-5xl lg:text-[3.7rem]">
              From Infrastructure
              <br />
              to{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
                What&apos;s Next.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
              Setiap workload memiliki kebutuhan yang berbeda. ARKNOVA membangun
              dan mengelola fondasi infrastructure melalui proses yang terarah,
              dari memahami kebutuhan hingga siap berkembang.
            </p>

            <a
              href="#products"
              className="how-arknova-cta group mt-8 inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              Explore ARKNOVA
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* =========================================
              RIGHT SIDE
          ========================================= */}
          <div className="how-arknova-process relative">
            {/* Continuous vertical line */}
            <div className="how-arknova-flow-line pointer-events-none absolute left-[27px] top-[28px] bottom-[28px] hidden w-[2px] md:block" />

            {/* =========================================
                STEPS
            ========================================= */}
            <div className="relative space-y-5">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className={`how-arknova-step group relative ${
                    isVisible ? "how-arknova-step-visible" : ""
                  }`}
                  style={{
                    animationDelay: `${350 + index * 180}ms`,
                  }}
                >
                  <div className="relative flex items-center gap-6">
                    {/* Number */}
                    <div className="relative z-10 shrink-0">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-full border bg-white text-sm font-bold shadow-[0_6px_20px_rgba(15,23,42,0.06)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_12px_30px_rgba(15,23,42,0.1)] ${
                          step.color === "emerald"
                            ? "border-emerald-200 text-emerald-500 group-hover:border-emerald-400"
                            : "border-sky-200 text-sky-400 group-hover:border-sky-400"
                        }`}
                      >
                        {step.number}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 min-w-0 flex-1 rounded-2xl border border-gray-200 bg-white px-6 py-5 shadow-[0_8px_25px_rgba(15,23,42,0.04)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-gray-300 group-hover:shadow-[0_16px_35px_rgba(15,23,42,0.07)]">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                              step.color === "emerald"
                                ? "bg-emerald-50 text-emerald-500"
                                : "bg-sky-50 text-sky-400"
                            }`}
                          >
                            {step.icon}
                          </div>

                          <h3 className="text-xl font-bold tracking-tight text-gray-900">
                            {step.title}
                          </h3>
                        </div>

                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            step.color === "emerald"
                              ? "bg-emerald-500"
                              : "bg-sky-400"
                          }`}
                        />
                      </div>

                      <p className="mt-3 max-w-xl text-sm leading-6 text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* =========================================
                            RESULT NODE
            ========================================= */}
            <div className="how-arknova-result relative mt-8 flex items-center gap-6">
              {/* Result circle */}
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-emerald-300 bg-emerald-50 text-emerald-500 shadow-[0_8px_25px_rgba(16,185,129,0.12)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 12 4 4 8-8"
                  />
                </svg>
              </div>

              {/* Result content */}
              <div className="min-w-0 flex-1 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-sky-50 px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-500">
                  The Result
                </p>

                <p className="mt-2 text-sm font-semibold leading-6 text-gray-800">
                  Infrastructure yang melindungi kebutuhan hari ini dan membuka
                  ruang untuk berkembang.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
