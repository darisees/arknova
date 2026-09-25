"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const team = [
  {
    name: "Haidar",
    role: "Technology Lead",
    image: "/team/haidar.jpeg",
  },
  {
    name: "Fathir",
    role: "Product Lead",
    image: "/team/fathir.jpeg",
  },
  {
    name: "Dilan",
    role: "Operations Lead",
    image: "/team/dilan.jpeg",
  },
  {
    name: "Faiz",
    role: "Business Lead",
    image: "/team/faiz.jpeg",
  },
];

export default function Team() {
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
      { threshold: 0.12 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`team-section ${isVisible ? "team-visible" : ""}`}
    >
      {/* =========================================
          BACKGROUND GRID
      ========================================= */}

      <div className="team-grid-background" />

      {/* =========================================
    EXTRA GRAPHIC ELEMENTS
========================================= */}

      <div className="team-graphic-layer">
        <span className="team-graphic graphic-arrow-1" />
        <span className="team-graphic graphic-arrow-2" />
        <span className="team-graphic graphic-arrow-3" />
        <span className="team-graphic graphic-arrow-4" />

        <span className="team-graphic graphic-bracket-1" />
        <span className="team-graphic graphic-bracket-2" />

        <span className="team-graphic graphic-ring-1" />
        <span className="team-graphic graphic-ring-2" />
        <span className="team-graphic graphic-ring-3" />

        <span className="team-graphic graphic-cross-1">+</span>
        <span className="team-graphic graphic-cross-2">×</span>
        <span className="team-graphic graphic-cross-3">+</span>
        <span className="team-graphic graphic-cross-4">×</span>
        <span className="team-graphic graphic-cross-5">+</span>

        <span className="team-graphic graphic-diamond-1" />
        <span className="team-graphic graphic-diamond-2" />
        <span className="team-graphic graphic-diamond-3" />

        <span className="team-graphic graphic-dash-1" />
        <span className="team-graphic graphic-dash-2" />
        <span className="team-graphic graphic-dash-3" />
        <span className="team-graphic graphic-dash-4" />

        <span className="team-graphic graphic-target-1" />
        <span className="team-graphic graphic-target-2" />

        <span className="team-graphic graphic-dot-1" />
        <span className="team-graphic graphic-dot-2" />
        <span className="team-graphic graphic-dot-3" />
        <span className="team-graphic graphic-dot-4" />
        <span className="team-graphic graphic-dot-5" />
        <span className="team-graphic graphic-dot-6" />
        <span className="team-graphic graphic-dot-7" />
        <span className="team-graphic graphic-dot-8" />
      </div>

      {/* =========================================
          AMBIENT GLOWS
      ========================================= */}

      <div className="team-ambient-glow team-glow-1" />
      <div className="team-ambient-glow team-glow-2" />
      <div className="team-ambient-glow team-glow-3" />

      {/* =========================================
          DECORATION - TOP LEFT
      ========================================= */}

      <div className="team-deco team-deco-1">
        <span className="deco-arrow deco-arrow-green" />
        <span className="deco-node deco-node-green" />
      </div>

      <div className="team-deco team-deco-2">
        <span className="deco-cross deco-cross-green">+</span>
      </div>

      <div className="team-deco team-deco-3">
        <span className="deco-diamond deco-diamond-blue" />
        <span className="deco-diamond-small" />
      </div>

      {/* =========================================
          DECORATION - TOP RIGHT
      ========================================= */}

      <div className="team-deco team-deco-4">
        <span className="deco-line deco-line-blue" />
        <span className="deco-arrow deco-arrow-blue" />
      </div>

      <div className="team-deco team-deco-5">
        <span className="deco-ring deco-ring-blue" />
      </div>

      <div className="team-deco team-deco-6">
        <span className="deco-cross deco-cross-blue">×</span>
        <span className="deco-dot" />
      </div>

      {/* =========================================
          DECORATION - MIDDLE LEFT
      ========================================= */}

      <div className="team-deco team-deco-7">
        <span className="deco-elbow deco-elbow-green" />
        <span className="deco-node deco-node-green" />
      </div>

      <div className="team-deco team-deco-8">
        <div className="deco-dots deco-dots-green">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* =========================================
          DECORATION - MIDDLE RIGHT
      ========================================= */}

      <div className="team-deco team-deco-9">
        <span className="deco-arrow deco-arrow-blue deco-arrow-left" />
        <span className="deco-node deco-node-blue" />
      </div>

      <div className="team-deco team-deco-10">
        <span className="deco-plus-grid">
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="team-deco team-deco-11">
        <span className="deco-ring deco-ring-green" />
        <span className="deco-ring-inner" />
      </div>

      {/* =========================================
          DECORATION - BOTTOM LEFT
      ========================================= */}

      <div className="team-deco team-deco-12">
        <span className="deco-line deco-line-green" />
        <span className="deco-dot deco-dot-green" />
        <span className="deco-dot deco-dot-blue" />
      </div>

      <div className="team-deco team-deco-13">
        <span className="deco-arrow deco-arrow-green deco-arrow-down" />
      </div>

      <div className="team-deco team-deco-14">
        <span className="deco-cross deco-cross-blue">+</span>
      </div>

      {/* =========================================
          DECORATION - BOTTOM RIGHT
      ========================================= */}

      <div className="team-deco team-deco-15">
        <span className="deco-diamond deco-diamond-green" />
        <span className="deco-diamond-outline" />
      </div>

      <div className="team-deco team-deco-16">
        <div className="deco-dots deco-dots-blue">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="team-deco team-deco-17">
        <span className="deco-line deco-line-blue" />
        <span className="deco-arrow deco-arrow-blue" />
      </div>

      {/* =========================================
          SCATTERED MICRO ELEMENTS
      ========================================= */}

      <span className="team-micro team-micro-1">+</span>
      <span className="team-micro team-micro-2">×</span>
      <span className="team-micro team-micro-3">+</span>
      <span className="team-micro team-micro-4">×</span>
      <span className="team-micro team-micro-5">+</span>
      <span className="team-micro team-micro-6">×</span>

      <div className="team-micro-dot team-micro-dot-1" />
      <div className="team-micro-dot team-micro-dot-2" />
      <div className="team-micro-dot team-micro-dot-3" />
      <div className="team-micro-dot team-micro-dot-4" />
      <div className="team-micro-dot team-micro-dot-5" />

      {/* =========================================
          CONTENT
      ========================================= */}

      <div className="site-container team-content">
        <div className="team-header">
          <div className="team-header-label">
            <span className="team-header-line-left" />
            <p>THE PEOPLE BEHIND ARKNOVA</p>
            <span className="team-header-line-right" />
          </div>

          <h2>
            Built by People.
            <br />
            <span>Driven by Possibility.</span>
          </h2>

          <p className="team-header-description">
            Empat orang dengan perspektif berbeda yang membangun ARKNOVA sebagai
            satu foundation untuk what&apos;s next.
          </p>
        </div>

        <div className="team-grid">
          {team.map((member, index) => (
            <article
              key={member.name}
              className="team-member"
              style={{
                animationDelay: `${250 + index * 140}ms`,
              }}
            >
              <div className="team-portrait">
                <div className="team-portrait-circle">
                  <div className="team-portrait-image">
                    <Image
                      src={member.image}
                      alt={`${member.name} - ARKNOVA`}
                      fill
                      sizes="240px"
                      loading={
                        member.name === "Haidar" || member.name === "Fathir"
                          ? "eager"
                          : "lazy"
                      }
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              <div className="team-member-info">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
