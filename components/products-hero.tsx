const capabilities = [
  {
    number: "01",
    name: "Deploy",
    detail: "Deploy aplikasi dengan lebih mudah",
    color: "mint",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 15V3m-5 5 5-5 5 5"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    name: "Orchestrate",
    detail: "Kelola workload secara terpusat",
    color: "blue",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="8" y="2.5" width="8" height="6" rx="1.5" />
        <rect x="2" y="16" width="8" height="5.5" rx="1.5" />
        <rect x="14" y="16" width="8" height="5.5" rx="1.5" />
        <path d="M12 8.5v4M6 16v-3.5h12V16" />
      </svg>
    ),
  },
  {
    number: "03",
    name: "Observe",
    detail: "Pantau kondisi infrastruktur secara real-time",
    color: "mint",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

function ProductArchitecture() {
  return (
    <div className="product-architecture-stack" id="platform-architecture">
      {/* Layer belakang */}
      <div className="product-architecture-back" aria-hidden="true" />

      {/* Panel utama */}
      <div className="product-architecture">
        <div className="architecture-topbar">
          <div className="architecture-window-controls" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <span className="architecture-label">PLATFORM ARCHITECTURE</span>

          <span className="architecture-status">
            <span className="architecture-status-dot" />
            CONCEPT PREVIEW
          </span>
        </div>

        <div className="architecture-content">
          {/* Application layer */}
          <div className="architecture-app-layer">
            <div className="architecture-app-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="15" rx="2.5" />
                <path d="M8 22h8M12 19v3M3 9h18" />
                <circle cx="6.5" cy="6.5" r=".5" />
                <circle cx="9" cy="6.5" r=".5" />
              </svg>
            </div>

            <div className="architecture-app-copy">
              <span>APPLICATION LAYER</span>
              <strong>Your applications</strong>
              <p>Apps · Services · Workloads</p>
            </div>
          </div>

          {/* Connector */}
          <div className="architecture-connector">
            <span className="architecture-connector-line" />
            <span className="architecture-connector-node" />
            <span className="architecture-connector-caption">
              CONNECTED WORKFLOW
            </span>
            <span className="architecture-connector-line" />
          </div>

          {/* Capabilities */}
          <div className="architecture-capabilities">
            {capabilities.map((capability) => (
              <div
                className={`architecture-capability ${capability.color}`}
                key={capability.name}
              >
                <div className="architecture-capability-heading">
                  <span className="architecture-capability-icon">
                    {capability.icon}
                  </span>

                  <span className="architecture-capability-number">
                    {capability.number}
                  </span>
                </div>

                <strong>{capability.name}</strong>

                <span className="architecture-capability-detail">
                  {capability.detail}
                </span>
              </div>
            ))}
          </div>

          {/* Infrastructure foundation */}
          <div className="architecture-foundation">
            <div className="architecture-foundation-symbol">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="m3 12.5 9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="architecture-foundation-copy">
              <strong>Cloud-native foundation</strong>
              <span>
                Infrastruktur sebagai fondasi yang menghubungkan setiap layer
              </span>
            </div>

            <span className="architecture-foundation-tag">FOUNDATION</span>
          </div>
        </div>

        {/* Footnote */}
        <div className="architecture-footnote">
          <span className="architecture-footnote-mark">i</span>
          Visualisasi konsep kapabilitas ARKNOVA yang direncanakan.
        </div>
      </div>
    </div>
  );
}

export default function ProductsHero() {
  return (
    <section className="product-control-hero">
      <div className="product-hero-grid" aria-hidden="true" />
      <div className="product-hero-glow" aria-hidden="true" />

      <div className="product-hero-container">
        {/* Hero copy */}
        <div className="product-hero-copy">
          <div className="product-hero-eyebrow ark-eyebrow">
            <span className="ark-eyebrow-line" />
            <span className="ark-eyebrow-text">THE INFRASTRUCTURE LAYER</span>
          </div>

          <h1 className="ark-title ark-title-hero">
            Your applications.
            <br />
            <span className="ark-accent">One connected</span>
            <br />
            foundation.
          </h1>

          <p className="product-hero-description ark-desc">
            Satu konsep platform untuk menghubungkan deployment aplikasi,
            orkestrasi container, dan pemantauan infrastruktur dalam satu alur
            yang terintegrasi.
          </p>

          <div className="product-hero-actions">
            <a className="ark-btn ark-btn-primary" href="#platform-architecture">
              Explore Platform
              <span className="ark-btn-arrow" aria-hidden="true">→</span>
            </a>

            <a
              className="ark-btn ark-btn-outline"
              href="#platform-architecture"
            >
              View Architecture
            </a>
          </div>
        </div>

        {/* Architecture visual */}
        <div className="product-hero-visual">
          <ProductArchitecture />
        </div>
      </div>
    </section>
  );
}
