"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutHero() {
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
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`about-hero ${
        isVisible ? "about-hero-visible" : ""
      }`}
    >
      <div className="about-hero-layout">

        {/* Visual */}
        <div className="about-hero-visual">
          <div className="about-hero-accent" />

          <div className="about-hero-image-frame">
            <img
              src="/about-hero.png"
              alt="ARKNOVA"
              className="about-hero-image"
            />

            <div className="about-hero-image-label">
              <span className="about-hero-image-dot" />
              <span>ARKNOVA</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="about-hero-content">
          <div className="about-hero-label ark-eyebrow">
            <span className="ark-eyebrow-line" />
            <p className="ark-eyebrow-text">ABOUT ARKNOVA</p>
          </div>

          <h1 className="ark-title ark-title-hero">
            Built on
            <br />
            <span className="ark-accent">Protection.</span>
            <br />
            <span className="ark-accent">
              Driven by Possibility.
            </span>
          </h1>

          <p className="about-hero-subtitle ark-desc">
            Infrastructure yang dirancang untuk melindungi apa yang penting
            dan membuka ruang untuk berkembang.
          </p>

          <div className="about-hero-divider" />

          <p className="about-hero-description">
            ARKNOVA dibangun dari sebuah ide sederhana: infrastructure bukan
            hanya tentang menjalankan technology, tetapi tentang melindungi
            apa yang penting dan memberi ruang untuk membangun apa yang
            berikutnya.
          </p>
        </div>
      </div>

      <div className="about-hero-glow about-hero-glow-left" />
      <div className="about-hero-glow about-hero-glow-right" />
    </section>
  );
}