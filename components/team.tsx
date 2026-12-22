"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const team = [
  {
    displayName: "Haidar",
    name: "Muhammad Haidar Abiyyah Yahya",
    role: "Technology Lead",
    image: "/team/haidar.jpeg",
    nim: "255150301111017",
    study: "Teknik Komputer",
    bio: "Mahasiswa yang besok jadi manager di AWS. Skill cloud-nya udah di atas, IPK-nya jangan ditanya.",
  },
  {
    displayName: "Fathir",
    name: "Fathir Rachman Wicaksono",
    role: "Product Lead",
    image: "/team/fathir.jpeg",
    nim: "255150300111029",
    study: "Teknik Komputer",
    bio: "Asisten lab di RESLAB berkedok Dokter Rhodes Island. Sibuk ngaslab iya, kejar event Arknights juga iya.",
  },
  {
    displayName: "Dilan",
    name: "Dhiya Alannafs",
    role: "Operations Lead",
    image: "/team/dilan.jpeg",
    nim: "255150300111027",
    study: "Teknik Komputer",
    bio: "Mahasiswa kupu-kupu garis keras. Kuliah tipis-tipis, gaming tebal-tebal, IPK yang penting tuntas.",
  },
  {
    displayName: "Faiz",
    name: "Muhammad Faiz",
    role: "Business Lead",
    image: "/team/faiz.jpeg",
    nim: "255150301111018",
    study: "Teknik Komputer",
    bio: "Mahasiswa robotik berkedok komedian. Logikanya jalan buat urusan hardware, tapi sering meleset kalau udah ngelawak.",
  },
];

type TeamMember = (typeof team)[number];

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const teamRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = teamRef.current;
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
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedMember) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMember(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedMember]);

  return (
    <>
      <section
        id="team"
        ref={teamRef}
        className={`team-section ${isVisible ? "team-visible" : ""}`}
      >
        {/* Background */}
        <div className="team-grid-background" />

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

        {/* Ambient glow */}
        <div className="team-ambient-glow team-glow-1" />
        <div className="team-ambient-glow team-glow-2" />
        <div className="team-ambient-glow team-glow-3" />

        {/* Decorative elements */}
        <div className="team-deco team-deco-1">
          <span className="deco-arrow deco-arrow-green" />
          <span className="deco-node deco-node-green" />
        </div>

        <div className="team-deco team-deco-2">
          <span className="deco-ring deco-ring-blue" />
          <span className="deco-ring-inner" />
        </div>

        <div className="team-deco team-deco-3">
          <span className="deco-arrow deco-arrow-blue deco-arrow-left" />
          <span className="deco-node deco-node-blue" />
        </div>

        <div className="team-deco team-deco-4">
          <span className="deco-cross deco-cross-green">+</span>
        </div>

        <div className="team-deco team-deco-5">
          <span className="deco-diamond deco-diamond-blue" />
          <span className="deco-diamond-outline" />
        </div>

        <div className="team-deco team-deco-6">
          <span className="deco-line deco-line-blue" />
          <span className="deco-dot deco-dot-green" />
          <span className="deco-dot deco-dot-blue" />
        </div>

        <div className="team-deco team-deco-7">
          <span className="deco-elbow deco-elbow-green" />
          <span className="deco-node deco-node-green" />
        </div>

        <div className="team-deco team-deco-8">
          <div className="deco-dots deco-dots-green">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
        </div>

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
            <i />
          </span>
        </div>

        <div className="team-deco team-deco-11">
          <span className="deco-ring deco-ring-green" />
          <span className="deco-ring-inner" />
        </div>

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

        <div className="team-deco team-deco-15">
          <span className="deco-diamond deco-diamond-green" />
          <span className="deco-diamond-outline" />
        </div>

        <div className="team-deco team-deco-16">
          <div className="deco-dots deco-dots-blue">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
        </div>

        <div className="team-deco team-deco-17">
          <span className="deco-line deco-line-blue" />
          <span className="deco-arrow deco-arrow-blue" />
        </div>

        {/* Micro elements */}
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

        {/* Main content */}
        <div className="site-container team-content">
          <div className="team-header">
            <div className="team-header-label ark-eyebrow">
              <span className="ark-eyebrow-line" />
              <p className="ark-eyebrow-text">THE PEOPLE BEHIND ARKNOVA</p>
              <span className="ark-eyebrow-line" />
            </div>

            <h2 className="ark-title">
              Built by People.
              <br />
              <span className="ark-accent">Driven by Possibility.</span>
            </h2>

            <p className="team-header-description ark-desc">
              Empat orang dengan perspektif berbeda yang membangun ARKNOVA
              sebagai satu foundation untuk what&apos;s next.
            </p>
          </div>

          <div className="team-grid">
            {team.map((member, index) => (
              <article
                key={member.name}
                className="team-member team-reveal"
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
                        priority={index < 2}
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>

                <div className="team-member-info">
                  <h3>{member.displayName}</h3>
                  <p>{member.role}</p>

                  <button
                    type="button"
                    className="ark-btn ark-btn-outline ark-btn-sm mt-4"
                    onClick={() => setSelectedMember(member)}
                  >
                    View Profile
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROFILE MODAL */}
      {selectedMember && (
        <div
          className="team-profile-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedMember.name} profile`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedMember(null);
            }
          }}
        >
          <div className="team-profile-backdrop" />

          <div className="team-profile-card">
            <button
              type="button"
              className="team-profile-close"
              aria-label="Close profile"
              onClick={() => setSelectedMember(null)}
            >
              ×
            </button>

            <div className="team-profile-photo-wrapper">
              <div className="team-profile-photo-glow" />

              <div className="team-profile-photo">
                <Image
                  src={selectedMember.image}
                  alt={`${selectedMember.name} - ARKNOVA`}
                  fill
                  sizes="(max-width: 768px) 240px, 360px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="team-profile-content">
              <p className="team-profile-label">ARKNOVA TEAM</p>

              <h3>{selectedMember.name}</h3>

              <p className="team-profile-role">{selectedMember.role}</p>

              <div className="team-profile-divider" />

              <div className="team-profile-detail">
                <span>NIM</span>
                <p>{selectedMember.nim}</p>
              </div>

              <div className="team-profile-detail">
                <span>PROGRAM STUDI</span>
                <p>{selectedMember.study}</p>
              </div>

              <div className="team-profile-detail team-profile-bio">
                <span>BIO</span>
                <p>{selectedMember.bio}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
