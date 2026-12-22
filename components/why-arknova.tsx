"use client";

import { useEffect, useRef, useState } from "react";

export default function WhyArknova() {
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
      className={`about-why-section ${
        isVisible ? "about-why-visible" : ""
      }`}
    >
      <div className="site-container">
        <div className="about-why-grid">

          {/* LEFT */}
          <div className="about-why-intro">
            <div className="about-section-label ark-eyebrow">
              <span className="ark-eyebrow-line" />
              <p className="ark-eyebrow-text">WHY ARKNOVA EXISTS</p>
            </div>

            <h2 className="ark-title">
              Infrastructure
              <br />
              <span className="ark-accent">should enable.</span>
            </h2>

            <p className="about-why-lead ark-desc">
              Seiring berkembangnya digital products, infrastructure menjadi
              lebih dari sekadar servers dan systems. Infrastructure menjadi
              fondasi yang menentukan seberapa secure, reliable, dan efficient
              sebuah product dapat terus berkembang.
            </p>
          </div>

          {/* RIGHT */}
          <div className="about-why-content">
            <p className="about-why-main">
              ARKNOVA hadir untuk membangun fondasi tersebut. Kami melihat
              infrastructure sebagai sesuatu yang seharusnya bekerja di balik
              layar, sehingga teams dapat lebih fokus pada product, innovation,
              dan growth.
            </p>

            <div className="about-why-points">
              <div className="about-why-point">
                <span className="about-why-point-line" />

                <div>
                  <h3>From Complexity</h3>
                  <p>
                    Infrastructure yang semakin kompleks dapat menjadi beban
                    bagi teams yang ingin terus berkembang.
                  </p>
                </div>
              </div>

              <div className="about-why-point">
                <span className="about-why-point-line" />

                <div>
                  <h3>To Foundation</h3>
                  <p>
                    ARKNOVA membangun infrastructure sebagai fondasi yang
                    reliable, secure, dan siap mengikuti kebutuhan.
                  </p>
                </div>
              </div>

              <div className="about-why-point">
                <span className="about-why-point-line" />

                <div>
                  <h3>For What&apos;s Next</h3>
                  <p>
                    Dengan fondasi yang tepat, teams memiliki lebih banyak
                    ruang untuk membangun dan berkembang.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}