import type { Metadata } from "next";
import Footer from "@/components/footer";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  whatsappUrl,
} from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact | ARKNOVA",
  description:
    "Hubungi tim ARKNOVA lewat WhatsApp atau Instagram untuk diskusi kebutuhan cloud infrastructure.",
};

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="ark-btn-arrow"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <main className="contact-page">
        <section className="site-container contact-hero">
          <div className="ark-eyebrow contact-eyebrow">
            <span className="ark-eyebrow-line" />
            <p className="ark-eyebrow-text">Contact ARKNOVA</p>
            <span className="ark-eyebrow-line" />
          </div>

          <h1 className="ark-title ark-title-hero">
            Let&apos;s Talk About
            <br />
            <span className="ark-accent">What&apos;s Next.</span>
          </h1>

          <p className="ark-desc contact-lead">
            Punya pertanyaan soal infrastructure, deployment, atau ingin
            berdiskusi tentang ARKNOVA? Hubungi kami lewat salah satu kanal
            di bawah.
          </p>

          <div className="contact-grid">
            <article className="contact-card">
              <span className="contact-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1Z" />
                  <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-1.9-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-1.9Z" />
                </svg>
              </span>

              <h2>WhatsApp</h2>
              <p>Chat langsung dengan tim ARKNOVA untuk pertanyaan cepat.</p>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ark-btn ark-btn-primary"
                >
                  Chat on WhatsApp
                  <ArrowIcon />
                </a>
              ) : (
                <span className="ark-btn ark-btn-outline contact-soon" aria-disabled="true">
                  Coming soon
                </span>
              )}
            </article>

            <article className="contact-card">
              <span className="contact-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M17.5 6.5h.01" />
                </svg>
              </span>

              <h2>Instagram</h2>
              <p>Ikuti kabar dan update terbaru ARKNOVA di @{INSTAGRAM_HANDLE}.</p>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ark-btn ark-btn-dark"
              >
                Follow on Instagram
                <ArrowIcon />
              </a>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
