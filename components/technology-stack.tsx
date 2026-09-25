"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const technologies = [
  {
    name: "Kubernetes",
    category: "Orchestration",
    logo: "/tech/kubernetes.svg",
    position: "left-bottom",
  },
  {
    name: "Docker",
    category: "Containers",
    logo: "/tech/docker.svg",
    position: "top-left",
  },
  {
    name: "Terraform",
    category: "Infrastructure as Code",
    logo: "/tech/terraform.svg",
    position: "top-right",
  },
  {
    name: "Helm",
    category: "Package Management",
    logo: "/tech/helm.svg",
    position: "left-top",
  },
  {
    name: "Prometheus",
    category: "Monitoring",
    logo: "/tech/prometheus.svg",
    position: "right-top",
  },
  {
    name: "Grafana",
    category: "Observability",
    logo: "/tech/grafana.svg",
    position: "right-bottom",
  },
  {
    name: "PostgreSQL",
    category: "Database",
    logo: "/tech/postgresql.svg",
    position: "bottom-left",
  },
  {
    name: "NGINX",
    category: "Networking",
    logo: "/tech/nginx.svg",
    position: "bottom-right",
  },
];

export default function TechnologyStack() {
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
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="technology-stack"
      className="technology-stack-section relative overflow-hidden bg-slate-50 py-14 lg:py-16"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-emerald-300/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-300/10 blur-3xl" />

      <div className="site-container relative">
        {/* Heading */}
        <div
          className={`technology-stack-heading mx-auto max-w-3xl text-center ${
            isVisible ? "technology-stack-visible" : ""
          }`}
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-emerald-500" />

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
              Technology Stack
            </p>

            <span className="h-px w-8 bg-sky-400" />
          </div>

          <h2 className="text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-5xl lg:text-[3.6rem]">
            Technology That
            <br />
            <span className="bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
              Powers ARKNOVA.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            A technology ecosystem designed to support modern cloud
            infrastructure, from deployment and orchestration to monitoring,
            networking, and data.
          </p>
        </div>

        {/* Technology Ecosystem */}
        <div
          className={`technology-ecosystem relative mx-auto mt-3 h-[620px] max-w-6xl sm:mt-5 ${
            isVisible ? "technology-stack-visible" : ""
          }`}
        >
          {/* Technical grid */}
          <div className="technology-grid pointer-events-none absolute inset-x-0 top-0 bottom-8 rounded-[3rem]" />

          {/* Connection lines */}
          <svg
            className="technology-connections pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1000 620"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="technologyGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#34d399" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.55" />
              </linearGradient>
            </defs>

            {/* Docker */}
            <path
              className="technology-line technology-line-1"
              d="M500 310 C420 250 315 190 205 130"
            />

            {/* Terraform */}
            <path
              className="technology-line technology-line-2"
              d="M500 310 C580 250 685 190 795 130"
            />

            {/* Helm */}
            <path
              className="technology-line technology-line-3"
              d="M500 310 C390 285 260 270 110 270"
            />

            {/* Prometheus */}
            <path
              className="technology-line technology-line-4"
              d="M500 310 C610 285 740 270 890 270"
            />

            {/* Kubernetes - former Ansible position */}
            <path
              className="technology-line technology-line-5"
              d="M500 310 C390 355 270 410 160 470"
            />

            {/* Grafana */}
            <path
              className="technology-line technology-line-6"
              d="M500 310 C610 355 730 410 840 470"
            />

            {/* PostgreSQL */}
            <path
              className="technology-line technology-line-7"
              d="M500 310 C450 390 400 465 350 535"
            />

            {/* NGINX */}
            <path
              className="technology-line technology-line-8"
              d="M500 310 C550 390 600 465 650 535"
            />
          </svg>

          {/* Cloud Core */}
          <div
            className={`technology-cloud-core ${
              isVisible ? "technology-cloud-core-visible" : ""
            }`}
          >
            <div className="technology-cloud-glow" />

            <div className="technology-cloud-orbit">
              <div className="technology-cloud-inner">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  className="relative h-16 w-16 text-white sm:h-20 sm:w-20"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 18h10a4 4 0 0 0 .7-7.94A6 6 0 0 0 6.1 8.5 4.5 4.5 0 0 0 7 18Z"
                  />

                  <circle cx="8" cy="13" r="0.7" fill="currentColor" />
                  <circle cx="12" cy="10" r="0.7" fill="currentColor" />
                  <circle cx="16" cy="14" r="0.7" fill="currentColor" />

                  <path strokeLinecap="round" d="M8 13h4M12 10v3M12 13h4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Technology Nodes */}
          {technologies.map((technology, index) => (
            <div
              key={technology.name}
              className={`technology-node technology-node-${technology.position} ${
                isVisible ? "technology-node-visible" : ""
              }`}
              style={{
                animationDelay: `${850 + index * 100}ms`,
              }}
            >
              <div className="technology-node-inner group">
                <div className="technology-node-logo">
                  <Image
                    src={technology.logo}
                    alt={technology.name}
                    width={64}
                    height={64}
                    className="h-12 w-12 object-contain sm:h-14 sm:w-14"
                  />
                </div>

                <div className="technology-node-info">
                  <p className="text-sm font-bold text-gray-900">
                    {technology.name}
                  </p>

                  <p className="mt-1 text-[11px] text-gray-500">
                    {technology.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div
          className={`technology-stack-bottom mx-auto mt-12 max-w-3xl text-center ${
            isVisible ? "technology-stack-visible" : ""
          }`}
        >
          <p className="text-sm leading-7 text-gray-500 sm:text-base">
            A foundation built around{" "}
            <span className="font-semibold text-gray-800">protection,</span>{" "}
            <span className="font-semibold text-emerald-600">reliability,</span>{" "}
            and <span className="font-semibold text-sky-500">scalability.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
