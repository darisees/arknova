"use client";

import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

const ecosystem = [
  "Compute",
  "Storage",
  "Networking",
  "Security",
  "AI Infrastructure",
];

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-grid" />

      <div className="site-container relative z-10">
        <div className="footer-main">
          {/* BRAND */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              ARK
              <span>NOVA</span>
            </Link>

            <p className="footer-tagline">
              Protect What Matters.
              <br />
              Build What&apos;s Next.
            </p>

            <p className="footer-description">
              Cloud infrastructure yang menjadi fondasi untuk melindungi aset
              digital dan membangun teknologi masa depan.
            </p>
          </div>

          {/* NAVIGATION */}
          <div className="footer-column">
            <p className="footer-column-title">Navigation</p>

            <nav className="footer-links">
              {navigation.map((item) => (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* ECOSYSTEM */}
          <div className="footer-column">
            <p className="footer-column-title">Ecosystem</p>

            <div className="footer-links">
              {ecosystem.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div className="footer-column">
            <p className="footer-column-title">Let&apos;s Connect</p>

            <p className="footer-contact-text">
              Ready to build what&apos;s next?
            </p>

            <Link href="/contact" className="footer-contact-link">
              Talk to ARKNOVA
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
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
        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>© 2026 ARKNOVA. All rights reserved.</p>

          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}