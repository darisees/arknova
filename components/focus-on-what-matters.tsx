"use client";

import { useEffect, useRef, useState } from "react";

const infrastructureItems = [
  {
    label: "Compute",
    color: "emerald",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path strokeLinecap="round" d="M8 8h8M8 12h5M8 16h3" />
      </svg>
    ),
  },
  {
    label: "Storage",
    color: "sky",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
      >
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </svg>
    ),
  },
  {
    label: "Security",
    color: "emerald",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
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
    label: "Scale",
    color: "sky",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
      >
        <path strokeLinecap="round" d="M4 19V5M4 19h16" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m7 15 4-4 3 2 5-6"
        />
      </svg>
    ),
  },
];

const foundationTraits = [
  { label: "Secure", color: "emerald" },
  { label: "Reliable", color: "sky" },
  { label: "Scalable", color: "emerald" },
  { label: "Future-ready", color: "sky" },
];

export default function FocusOnWhatMatters() {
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
      id="focus"
      className="focus-section relative overflow-hidden bg-white py-16 lg:py-20"
    >
      <div className="focus-ambient-glow pointer-events-none absolute left-1/2 top-[54%] h-[520px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300/10 blur-[120px]" />

      <div className="site-container relative">
        {/* Heading */}
        <div
          className={`focus-heading relative z-20 mx-auto max-w-4xl text-center ${
            isVisible ? "focus-visible" : ""
          }`}
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-emerald-500" />

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
              Focus on What Matters
            </p>

            <span className="h-px w-8 bg-sky-400" />
          </div>

          <h2 className="text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-5xl lg:text-[3.7rem]">
            You Build the Experience.
            <br />
            <span className="bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
              We Power What&apos;s Behind It.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            ARKNOVA menangani fondasi cloud infrastructure di balik produk
            digital, sehingga tim dapat lebih fokus membangun, melayani
            pengguna, dan menciptakan apa yang berikutnya.
          </p>
        </div>

        {/* Architecture */}
        <div
          className={`focus-architecture relative mx-auto mt-12 max-w-6xl ${
            isVisible ? "focus-visible" : ""
          }`}
        >
          {/* Background grid */}
          <div className="focus-grid pointer-events-none absolute inset-x-0 top-0 bottom-0 overflow-hidden rounded-[3rem]">
            <div className="absolute inset-0 [background-image:linear-gradient(to_right,#dbe4e8_1px,transparent_1px),linear-gradient(to_bottom,#dbe4e8_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_7%,black_93%,transparent_100%)] opacity-[0.38]" />
          </div>

          {/* Your Product */}
          <div className="focus-product relative z-20 mx-auto max-w-2xl">
            <div className="focus-product-card relative rounded-[2rem] border border-gray-300 bg-white px-7 py-8 shadow-[0_16px_45px_rgba(15,23,42,0.07)] sm:px-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                  Your Product
                </span>

                <span className="flex items-center gap-2 text-sm font-semibold">
                  <span className="focus-status-dot h-2 w-2 rounded-full bg-emerald-500" />

                  <span className="bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
                    Live
                  </span>
                </span>
              </div>

              <div className="mt-7 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gray-900 text-white shadow-lg">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-7 w-7"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 7.5 12 4l8 3.5v9L12 20l-8-3.5v-9Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4 7.5 8 4 8-4M12 11.5V20"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="text-xl font-bold tracking-tight text-gray-900">
                    Your Digital Experience
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Products, applications, and services
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Branches */}
          <div className="focus-branch-area relative mx-auto mt-1 hidden h-[235px] max-w-5xl md:block">
            <svg
              viewBox="0 0 1000 235"
              preserveAspectRatio="none"
              className="absolute inset-0 z-10 h-full w-full overflow-visible"
              fill="none"
            >
              {/* Protect branch → ARKNOVA */}
              <path
                className="focus-branch-line focus-branch-line-left"
                d="M500 0 V58 C500 82 410 82 350 112 V203"
                stroke="url(#focusBranchGradient)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Enable branch → ARKNOVA */}
              <path
                className="focus-branch-line focus-branch-line-right"
                d="M500 0 V58 C500 82 590 82 650 112 V203"
                stroke="url(#focusBranchGradient)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <defs>
                <linearGradient
                  id="focusBranchGradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#34d399" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Protect */}
            <div className="focus-branch-card focus-branch-protect absolute left-[24%] top-[94px] z-20">
              <div className="flex items-center gap-3 rounded-full border border-emerald-300 bg-white px-5 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-4 w-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3 19 6v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6l7-3Z"
                    />
                    <path strokeLinecap="round" d="m9.5 12 1.7 1.7 3.5-3.5" />
                  </svg>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-900">Protect</p>
                  <p className="text-[11px] text-gray-500">
                    Menjaga aset tetap aman
                  </p>
                </div>
              </div>
            </div>

            {/* Enable */}
            <div className="focus-branch-card focus-branch-enable absolute right-[22%] top-[94px] z-20">
              <div className="flex items-center gap-3 rounded-full border border-sky-300 bg-white px-5 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-50 text-sky-400">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-4 w-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 19V5M4 19h16"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m7 15 4-4 3 2 5-6"
                    />
                  </svg>
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-900">Enable</p>
                  <p className="text-[11px] text-gray-500">
                    Membuka ruang untuk berkembang
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Mobile */}
          <div className="focus-mobile-branches mt-8 flex flex-col items-center md:hidden">
            <div className="h-10 w-px bg-gradient-to-b from-emerald-300 to-sky-300" />

            <div className="grid w-full max-w-sm grid-cols-2 gap-3">
              <div className="focus-float rounded-2xl border border-emerald-300 bg-white px-4 py-4 text-center shadow-sm">
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                  <span className="text-sm">✓</span>
                </div>

                <p className="mt-2 text-sm font-bold text-gray-900">Protect</p>
              </div>

              <div className="focus-float-slow rounded-2xl border border-sky-300 bg-white px-4 py-4 text-center shadow-sm">
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-sky-50 text-sky-400">
                  <span className="text-sm">↗</span>
                </div>

                <p className="mt-2 text-sm font-bold text-gray-900">Enable</p>
              </div>
            </div>

            <div className="h-8 w-px bg-gradient-to-b from-emerald-300 to-sky-300" />
          </div>

          {/* ARKNOVA */}
          <div className="focus-arknova relative z-20 mx-auto -mt-8 max-w-3xl">
            <div className="focus-arknova-card relative overflow-hidden rounded-[2rem] border border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-6 py-10 shadow-[0_25px_70px_rgba(16,185,129,0.10)] sm:px-10">
              <div className="focus-arknova-glow pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl" />

              <div className="focus-arknova-glow pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-emerald-300/20 blur-3xl" />

              <div className="relative text-center">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
                  The Foundation
                </span>

                <h3 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  ARK
                  <span className="bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
                    NOVA
                  </span>
                </h3>

                <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                  Cloud infrastructure yang menjaga workload tetap aman,
                  reliable, dan siap berkembang.
                </p>
              </div>

              <div className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {foundationTraits.map((item, index) => (
                  <div
                    key={item.label}
                    className={`focus-trait ${
                      item.color === "emerald"
                        ? "border-emerald-100"
                        : "border-sky-100"
                    }`}
                    style={{
                      animationDelay: `${2000 + index * 120}ms`,
                    }}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.color === "emerald"
                          ? "bg-emerald-500"
                          : "bg-sky-400"
                      }`}
                    />

                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Output lines */}
          <div className="focus-output-flow relative mx-auto hidden h-[90px] max-w-5xl md:block">
            <svg
              viewBox="0 0 1000 90"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              {[125, 375, 625, 875].map((x) => (
                <path
                  key={x}
                  className="focus-output-line"
                  d={`M500 0 V22 C500 40 ${x} 40 ${x} 68`}
                  stroke="url(#focusOutputGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}

              <defs>
                <linearGradient
                  id="focusOutputGradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#34d399" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Infrastructure capabilities */}
          <div className="focus-capabilities-output mx-auto grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4">
            {infrastructureItems.map((item, index) => (
              <div
                key={item.label}
                className={`focus-output-item ${
                  item.color === "emerald"
                    ? "border-emerald-200"
                    : "border-sky-200"
                } ${index % 2 === 0 ? "focus-float" : "focus-float-slow"}`}
              >
                <span
                  className={
                    item.color === "emerald"
                      ? "text-emerald-500"
                      : "text-sky-400"
                  }
                >
                  {item.icon}
                </span>

                {item.label}
              </div>
            ))}
          </div>

          {/* Final message */}
          <div
            className={`focus-final-message ${
              isVisible ? "focus-visible" : ""
            }`}
          >
            <div className="mx-auto mt-12 h-px w-16 bg-gradient-to-r from-emerald-400 to-sky-400" />

            <p className="mt-6 text-center text-sm font-medium text-gray-500">
              Less time managing infrastructure.
            </p>

            <p className="mt-1 text-center text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              More room to build what&apos;s next.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
