"use client";

import { useEffect, useRef, useState } from "react";

import type { ReactNode } from "react";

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

function WorkflowIcon({
  children,
  variant,
}: {
  children: ReactNode;
  variant: "blue" | "green";
}) {
  return (
    <div className={`pwf-icon pwf-icon--${variant}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </div>
  );
}

function WorkflowArrow() {
  return (
    <div className="pwf-connector" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </div>
  );
}

export default function ProductsWorkflow() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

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

        <div className="pwf-panel">
          <div className="pwf-panel-top">
            <div className="pwf-panel-label">
              <span className="pwf-status-dot" />
              APPLICATION LIFECYCLE
            </div>

            <span className="pwf-panel-tag">CONCEPTUAL WORKFLOW</span>
          </div>

          <div className="pwf-flow">
            {workflowSteps.map((step, index) => (
              <div className="pwf-flow-item" key={step.id}>
                <article className={`pwf-step pwf-step--${step.id}`}>
                  <div className="pwf-step-top">
                    <span className="pwf-step-label">{step.label}</span>

                    <WorkflowIcon
                      variant={
                        step.id === "application" || step.id === "orchestrate"
                          ? "blue"
                          : "green"
                      }
                    >
                      {step.icon}
                    </WorkflowIcon>
                  </div>

                  <div className="pwf-step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>

                  {index === 0 && (
                    <span className="pwf-step-foot">STARTING POINT</span>
                  )}

                  {index === workflowSteps.length - 1 && (
                    <span className="pwf-step-foot">
                      OPERATIONAL VISIBILITY
                    </span>
                  )}
                </article>

                {index < workflowSteps.length - 1 && <WorkflowArrow />}
              </div>
            ))}
          </div>

          <div className="pwf-panel-bottom">
            <span className="pwf-info-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
            </span>

            <p>
              Alur ini menghubungkan tiga kapabilitas utama, dari deployment
              hingga pemantauan workload.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
