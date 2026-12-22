"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function FinalCTA() {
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
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`final-cta-section ${
        isVisible ? "final-cta-visible" : ""
      }`}
    >
      <div className="site-container">
        <div className="final-cta-wrapper">
          {/* Technical background */}
          <div className="final-cta-grid" />

          {/* Ambient gradient */}
          <div className="final-cta-glow final-cta-glow-left" />
          <div className="final-cta-glow final-cta-glow-right" />

          {/* Content */}
          <div className="final-cta-content">
            <div className="final-cta-label ark-eyebrow">
              <span className="ark-eyebrow-line" />
              <p className="ark-eyebrow-text">LET&apos;S BUILD WHAT&apos;S NEXT</p>
            </div>

            <h2 className="ark-title">
              Ready to Build
              <br />
              <span className="ark-accent">What&apos;s Next?</span>
            </h2>

            <p className="final-cta-description ark-desc">
              Infrastruktur yang tepat memberi lebih banyak ruang untuk fokus
              pada product, innovation, dan growth.
            </p>

            <Link href="/contact" className="ark-btn ark-btn-primary mt-8">
              <span>Talk to ARKNOVA</span>

              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="ark-btn-arrow"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 10h11M11 5l5 5-5 5"
                />
              </svg>
            </Link>
          </div>

          {/* Photo */}
          <div className="final-cta-person">
            <div className="final-cta-person-glow" />

            <Image
              src="/faiz-cta.png"
              alt="ARKNOVA team member"
              width={1088}
              height={1378}
              quality={100}
              priority={false}
              className="final-cta-person-image"
            />
          </div>

          {/* Decorative accent */}
          <div className="final-cta-accent final-cta-accent-top" />
          <div className="final-cta-accent final-cta-accent-bottom" />
        </div>
      </div>
    </section>
  );
}