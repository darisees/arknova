"use client";

import { useEffect, useRef, useState } from "react";

/* =========================================
   CAPABILITY DATA
   ========================================= */

const capabilities = [
  {
    number: "01",
    id: "deploy",
    name: "Deploy",
    navDescription: "Rilis dan jalankan aplikasi",
    mapDescription: "Release applications",
    title: "Rilis aplikasi dengan lebih terarah.",
    description:
      "Proses deployment dimulai dari menyiapkan kode dan dependensinya, membangun aplikasi, lalu merilisnya ke lingkungan tujuan hingga siap dijalankan. Dengan memahami alur dari build sampai runtime, tim dapat melihat tahapan yang sudah dilalui, mengetahui proses yang sedang berlangsung, dan lebih mudah mengidentifikasi bagian yang perlu diperiksa ketika rilis mengalami kendala.",
    points: [
      "Tahapan rilis",
      "Alur build hingga runtime",
      "Visibilitas deployment",
    ],
  },
  {
    number: "02",
    id: "orchestrate",
    name: "Orchestrate",
    navDescription: "Atur layanan dan workload",
    mapDescription: "Coordinate workloads",
    title: "Pahami hubungan di dalam sistem.",
    description:
      "Aplikasi modern biasanya terdiri dari beberapa layanan dan workload yang saling berkomunikasi serta memiliki ketergantungan satu sama lain. Orchestrate membantu tim memahami bagaimana komponen tersebut diorganisasi, bagaimana hubungan antar service terbentuk, dan bagaimana perubahan pada satu komponen dapat memengaruhi bagian lainnya. Dengan gambaran hubungan yang lebih jelas, tim dapat memahami struktur sistem secara menyeluruh.",
    points: [
      "Hubungan antar service",
      "Struktur workload",
      "Ketergantungan komponen",
    ],
  },
  {
    number: "03",
    id: "observe",
    name: "Observe",
    navDescription: "Pantau kondisi infrastruktur",
    mapDescription: "Monitor system health",
    title: "Kenali kondisi infrastruktur dengan lebih jelas.",
    description:
      "Menjalankan aplikasi saja tidak cukup. Tim juga perlu memahami apakah sistem tetap sehat, bagaimana resource digunakan, dan aktivitas apa yang sedang berlangsung pada workload. Observe membantu menyajikan gambaran operasional melalui informasi kesehatan sistem, tren penggunaan resource, dan aktivitas workload sehingga perubahan yang tidak biasa serta potensi masalah lebih mudah dikenali dan ditelusuri.",
    points: [
      "Kesehatan sistem",
      "Tren penggunaan resource",
      "Aktivitas workload",
    ],
  },
] as const;

type CapabilityId = (typeof capabilities)[number]["id"];

/* =========================================
   INFRASTRUCTURE CONCEPT MAP
   Visual interaktif di Capability Explorer
   ========================================= */

function ProductsConceptMap({
  activeId,
  onSelect,
}: {
  activeId: CapabilityId | null;
  onSelect: (id: CapabilityId) => void;
}) {
  const active = capabilities.find((item) => item.id === activeId) ?? null;

  return (
    <div className="pcm-map">
      {/* Map header */}

      <div className="pcm-map-meta">
        <span className="pcm-map-label">
          <span className="pcm-live-dot" />
          CONCEPTUAL ARCHITECTURE
        </span>

        <span className="pcm-map-focus">
          {active ? active.name : "Select capability"}
        </span>
      </div>

      <div className="pcm-diagram">
        {/* Application source */}

        <div className="pcm-source">
          <div className="pcm-node-icon pcm-node-icon--blue">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="4" width="18" height="15" rx="2.5" />
              <path d="M8 22h8M12 19v3M3 9h18" />
              <circle cx="6.5" cy="6.5" r=".5" />
              <circle cx="9" cy="6.5" r=".5" />
            </svg>
          </div>

          <div className="pcm-source-copy">
            <span className="pcm-overline">APPLICATION LAYER</span>
            <strong>Your applications</strong>
            <p>Apps, APIs, and services</p>
          </div>

          <div className="pcm-source-tags">
            <span>Frontend</span>
            <span>Backend</span>
          </div>
        </div>

        {/* Application to ARKNOVA */}

        <div className="pcm-connector pcm-connector--source" aria-hidden="true">
          <span />
        </div>

        {/* ARKNOVA control layer */}

        <div className="pcm-core">
          <div className="pcm-core-header">
            <div className="pcm-brand-mark">
              <img
                src="/logo.png"
                alt="ARKNOVA Logo"
                className="pcm-brand-logo"
              />
            </div>

            <div className="pcm-core-title">
              <span className="pcm-overline">INFRASTRUCTURE CONTROL LAYER</span>

              <h4>ARKNOVA</h4>

              <p>One platform. Connected infrastructure.</p>
            </div>

            <span className="pcm-core-status">
              <i />
              Core layer
            </span>
          </div>

          <div className="pcm-core-divider" />

          <p className="pcm-hint">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.9-2.5L4.2 15a1.5 1.5 0 0 1 2.4-1.8L9 15.5" />
            </svg>
            Pilih salah satu kapabilitas untuk melihat detailnya.
          </p>

          {/* Interactive capability selector */}

          <div
            className="pcm-capabilities"
            role="group"
            aria-label="Select an ARKNOVA capability"
          >
            {capabilities.map((item) => {
              const isActive = activeId === item.id;

              const iconColor = item.id === "orchestrate" ? "blue" : "green";

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`pcm-capability ${isActive ? "is-active" : ""}`}
                  onClick={() => onSelect(item.id)}
                  aria-pressed={isActive}
                  aria-label={`${item.name}: ${item.navDescription}`}
                >
                  {/* Capability icon */}

                  <span
                    className={`pcm-capability-icon pcm-capability-icon--${iconColor}`}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {item.id === "deploy" && (
                        <>
                          <path d="M12 15V3m-5 5 5-5 5 5" />
                          <path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                        </>
                      )}

                      {item.id === "orchestrate" && (
                        <>
                          <rect x="8" y="2.5" width="8" height="6" rx="1.5" />
                          <rect x="2" y="16" width="8" height="5.5" rx="1.5" />
                          <rect x="14" y="16" width="8" height="5.5" rx="1.5" />
                          <path d="M12 8.5v4M6 16v-3.5h12V16" />
                        </>
                      )}

                      {item.id === "observe" && (
                        <>
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                          <circle cx="12" cy="12" r="3" />
                        </>
                      )}
                    </svg>
                  </span>

                  {/* Capability title and subtitle */}

                  <span className="pcm-capability-copy">
                    <strong>{item.name}</strong>
                    <span>{item.mapDescription}</span>
                  </span>

                  {/* Active indicator */}

                  {isActive && (
                    <span
                      className="pcm-capability-indicator"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Capability details appear after selection */}

          {active && (
            <div
              className="pcm-capability-detail"
              key={active.id}
              aria-live="polite"
            >
              <div className="pcm-capability-detail-heading">
                <span className="pcm-overline">
                  {active.name.toUpperCase()} CAPABILITY
                </span>

                <h3>{active.title}</h3>

                <p>{active.description}</p>
              </div>

              <ul className="pcm-capability-detail-points">
                {active.points.map((point, index) => (
                  <li key={point}>
                    <span
                      className={`pcm-detail-dot ${
                        index % 2 === 0 ? "is-green" : "is-blue"
                      }`}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================
   PRODUCTS — CORE CAPABILITIES
   ========================================= */

export default function ProductsCapabilities() {
  // Deploy langsung terbuka supaya pengunjung tahu kartu bisa dipilih.
  const [activeId, setActiveId] = useState<CapabilityId | null>("deploy");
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
      className={`product-capabilities ${hasEnteredView ? "is-in-view" : ""}`}
      id="capabilities"
      aria-labelledby="pc-heading"
    >
      <div className="pc-shell">
        {/* Section introduction */}

        <div className="pc-intro">
          <div className="product-hero-eyebrow ark-eyebrow">
            <span className="ark-eyebrow-line" />
            <span className="ark-eyebrow-text">CAPABILITY EXPLORER</span>
          </div>

          <div className="pc-intro-grid">
            <h2 id="pc-heading" className="ark-title">
              From release to runtime.
              <br />
              <span className="ark-accent">See the bigger picture.</span>
            </h2>

            <p className="ark-desc">
              Lihat bagaimana ARKNOVA membantu tim merilis aplikasi, mengelola
              layanan, dan memantau infrastruktur dengan lebih terarah.
            </p>
          </div>
        </div>

        {/* Interactive architecture map */}

        <div className="pc-explorer">
          <ProductsConceptMap activeId={activeId} onSelect={setActiveId} />
        </div>
      </div>
    </section>
  );
}
