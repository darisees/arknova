"use client";

import { useEffect, useRef, useState } from "react";

import type { CSSProperties, ReactNode } from "react";

type WorkflowStep = {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: ReactNode;
};

const workflowSteps: WorkflowStep[] = [
  {
    id: "application",
    label: "INPUT",
    title: "Application",
    description:
      "Aplikasi atau workload yang akan dijalankan di atas fondasi ARKNOVA.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="15" rx="2.5" />
        <path d="M8 22h8M12 19v3M3 9h18" />
        <circle cx="6.5" cy="6.5" r=".5" />
        <circle cx="9" cy="6.5" r=".5" />
      </>
    ),
  },
  {
    id: "deploy",
    label: "01 / RELEASE",
    title: "Deploy",
    description: "Menyiapkan dan merilis aplikasi ke lingkungan target.",
    icon: (
      <>
        <path d="M12 15V3m-5 5 5-5 5 5" />
        <path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
      </>
    ),
  },
  {
    id: "orchestrate",
    label: "02 / MANAGE",
    title: "Orchestrate",
    description: "Mengatur bagaimana workload dijalankan dan dikelola.",
    icon: (
      <>
        <rect x="8" y="2.5" width="8" height="6" rx="1.5" />
        <rect x="2" y="16" width="8" height="6" rx="1.5" />
        <rect x="14" y="16" width="8" height="6" rx="1.5" />
        <path d="M12 8.5v4M6 16v-3.5h12V16" />
      </>
    ),
  },
  {
    id: "observe",
    label: "03 / VISIBILITY",
    title: "Observe",
    description:
      "Memberikan visibilitas terhadap kondisi dan perilaku workload.",
    icon: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
];

export default function ProductsWorkflow() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Walk through the steps on its own until the visitor takes over.
  useEffect(() => {
    if (!hasEnteredView || isPaused) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % workflowSteps.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [hasEnteredView, isPaused]);

  const lastIndex = workflowSteps.length - 1;
  const progress = (activeIndex / lastIndex) * 100;

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -5% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={sectionRef}
      className={`pwf-section ${hasEnteredView ? "is-in-view" : ""}`}
      id="platform-workflow"
      aria-labelledby="pwf-heading"
    >
      <div className="pwf-container">
        <header className="pwf-heading">
          <div className="pwf-eyebrow ark-eyebrow">
            <span className="ark-eyebrow-line" />
            <span className="ark-eyebrow-text">PLATFORM WORKFLOW</span>
          </div>

          <div className="pwf-heading-main">
            <h2 id="pwf-title" className="ark-title">
              From application
              <br />
              to <span className="ark-accent">runtime visibility.</span>
            </h2>

            <p className="ark-desc">
              Explore how application deployment, workload orchestration, and
              observability connect within the ARKNOVA platform concept.
            </p>
          </div>
        </header>

        <div
          className="pwf-track"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="pwf-track-head">
            <span className="pwf-track-label">
              <span className="pwf-status-dot" aria-hidden="true" />
              APPLICATION LIFECYCLE
            </span>

            <span className="pwf-track-count" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} / {String(workflowSteps.length).padStart(2, "0")}
            </span>
          </div>

          <ol className="pwf-steps">
            <li className="pwf-rail" aria-hidden="true">
              <span
                className="pwf-rail-fill"
                style={{ "--pwf-progress": `${progress}%` } as CSSProperties}
              />
            </li>

            {workflowSteps.map((step, index) => {
              const state =
                index === activeIndex
                  ? "is-active"
                  : index < activeIndex
                    ? "is-done"
                    : "";

              return (
                <li
                  key={step.id}
                  className={`pwf-step ${state}`}
                  aria-current={index === activeIndex ? "step" : undefined}
                >
                  <button
                    type="button"
                    className="pwf-node"
                    onClick={() => setActiveIndex(index)}
                    onFocus={() => {
                      setIsPaused(true);
                      setActiveIndex(index);
                    }}
                    onBlur={() => setIsPaused(false)}
                    onMouseEnter={() => setActiveIndex(index)}
                    aria-label={`${step.title}: ${step.description}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {step.icon}
                    </svg>
                  </button>

                  <div className="pwf-step-copy">
                    <span className="pwf-step-label">{step.label}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="pwf-track-note">
            Alur ini menghubungkan tiga kapabilitas utama, dari deployment
            hingga pemantauan workload.
          </p>
        </div>
      </div>
    </section>
  );
}
