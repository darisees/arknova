"use client";

import { useEffect, useRef, useState } from "react";

export default function ArkNova() {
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
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`ark-nova-section ${
        isVisible ? "ark-nova-visible" : ""
      }`}
    >
      <div className="site-container">
        {/* HEADER */}
        <div className="ark-nova-header">
          <div className="ark-nova-header-main">
            <div className="about-section-label ark-eyebrow">
              <span className="ark-eyebrow-line" />
              <p className="ark-eyebrow-text">THE NAME BEHIND ARKNOVA</p>
            </div>

            <h2 className="ark-title">
              Two Ideas.
              <br />
              <span className="ark-accent">One Foundation.</span>
            </h2>
          </div>

          <div className="ark-nova-header-description">
            <p className="ark-desc">
              ARKNOVA lahir dari dua ide yang menjadi dasar cara kami
              membangun infrastructure: protection untuk menjaga apa yang
              penting, dan possibility untuk membuka ruang bagi apa yang
              berikutnya.
            </p>
          </div>
        </div>

        {/* STORY */}
        <div className="ark-nova-story">
          {/* ARK */}
          <div className="ark-nova-side ark-nova-side-left">
            <div className="ark-nova-number">01</div>

            <div className="ark-nova-word">
              <span>ARK</span>
            </div>

            <div className="ark-nova-accent">
              <span />
              <p>PROTECTION</p>
            </div>

            <p className="ark-nova-description">
              Sebuah protective vessel yang melambangkan security,
              reliability, continuity, dan trust.
            </p>

            <div className="ark-nova-keywords">
              <span>Security</span>
              <span>Reliability</span>
              <span>Trust</span>
            </div>
          </div>

          {/* CENTER LOGO */}
          <div className="ark-nova-center">
            <div className="ark-nova-logo-float">
              <div className="ark-nova-orbit ark-nova-orbit-one">
                <span />
              </div>

              <div className="ark-nova-orbit ark-nova-orbit-two">
                <span />
              </div>

              <div className="ark-nova-logo-glow" />

              <div className="ark-nova-logo-wrapper">
                <img
                  src="/logo.png"
                  alt="ARKNOVA Logo"
                  className="ark-nova-logo"
                />
              </div>
            </div>

            <div className="ark-nova-center-label">
              <span />
              <p>ARKNOVA</p>
              <span />
            </div>
          </div>

          {/* NOVA */}
          <div className="ark-nova-side ark-nova-side-right">
            <div className="ark-nova-number">02</div>

            <div className="ark-nova-word">
              <span>NOVA</span>
            </div>

            <div className="ark-nova-accent">
              <span />
              <p>POSSIBILITY</p>
            </div>

            <p className="ark-nova-description">
              Sebuah astronomical phenomenon yang merepresentasikan
              innovation, growth, transformation, dan new possibilities.
            </p>

            <div className="ark-nova-keywords">
              <span>Innovation</span>
              <span>Growth</span>
              <span>Possibility</span>
            </div>
          </div>
        </div>

        {/* TAGLINE */}
        <div className="ark-nova-bottom">
          <div className="ark-nova-bottom-line" />

          <p>
            <span>Protect What Matters.</span>{" "}
            Build What&apos;s Next.
          </p>

          <div className="ark-nova-bottom-line" />
        </div>
      </div>
    </section>
  );
}