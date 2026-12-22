"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "Apa itu ARKNOVA?",
    answer:
      "ARKNOVA adalah cloud infrastructure company yang menyediakan fondasi digital untuk membantu melindungi aset dan menjalankan workload dengan lebih reliable dan scalable.",
  },
  {
    question: "ARKNOVA ditujukan untuk siapa?",
    answer:
      "ARKNOVA dirancang untuk startups, developers, businesses, enterprise, dan technology teams yang membutuhkan infrastructure untuk menjalankan dan mengembangkan produk digital.",
  },
  {
    question: "Apa saja yang disediakan ARKNOVA?",
    answer:
      "ARKNOVA menyediakan infrastructure ecosystem yang mencakup compute, storage, networking, security, backup, database, Kubernetes, hingga AI infrastructure.",
  },
  {
    question:
      "Apakah infrastructure ARKNOVA dapat mengikuti perkembangan workload?",
    answer:
      "Infrastructure ARKNOVA dirancang agar dapat mengikuti perubahan workload dan kebutuhan sistem ketika produk berkembang.",
  },
  {
    question: "Apakah ARKNOVA hanya untuk bisnis berskala besar?",
    answer:
      "Tidak. ARKNOVA ditujukan untuk berbagai tahap perkembangan, mulai dari early-stage startup hingga kebutuhan enterprise.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className={`faq-section ${isVisible ? "faq-visible" : ""}`}
    >
      <div className="site-container">
        {/* Header */}
        <div className="faq-header">
          <div className="faq-label-row ark-eyebrow">
            <span className="ark-eyebrow-line" />

            <p className="ark-eyebrow-text">FAQ</p>

            <span className="ark-eyebrow-line" />
          </div>

          <h2 className="ark-title">
            Frequently Asked <span className="ark-accent">Questions.</span>
          </h2>

          <p className="faq-description ark-desc">
            Pertanyaan umum tentang ARKNOVA, infrastructure, dan bagaimana
            kami membantu membangun fondasi digital.
          </p>
        </div>

        {/* Questions */}
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`faq-item ${
                  isVisible ? "faq-item-visible" : ""
                } ${isOpen ? "faq-item-open" : ""}`}
                style={{
                  animationDelay: `${300 + index * 100}ms`,
                }}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>

                  <span className="faq-toggle" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>

                <div className="faq-answer-wrapper">
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}