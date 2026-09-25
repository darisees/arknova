const challenges = [
  {
    number: "01",
    title: "Unreliable Infrastructure",
    description:
      "Downtime dan masalah infrastructure dapat mengganggu aplikasi serta operasional digital.",
    color: "emerald",
  },
  {
    number: "02",
    title: "Growing Digital Assets",
    description:
      "Bertambahnya data dan workload membutuhkan fondasi yang secure dan reliable agar tetap dapat dikelola dengan baik.",
    color: "sky",
  },
  {
    number: "03",
    title: "Scaling Challenges",
    description:
      "Ketika kebutuhan berkembang, infrastructure harus mampu mengikuti pertumbuhan tanpa menjadi batasan.",
    color: "emerald",
  },
];

export default function InfrastructureChallenge() {
  return (
    <section
      id="challenge"
      className="challenge-section relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-10 pb-24 lg:pt-14 lg:pb-28"
    >
      {/* Decorative Background */}
      <div className="challenge-glow challenge-glow-left pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-emerald-300/15 blur-3xl" />

      <div className="challenge-glow challenge-glow-right pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-sky-300/15 blur-3xl" />

      <div className="site-container relative">
        {/* Section Heading */}
        <div className="challenge-reveal grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-emerald-500" />

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
                The Infrastructure Challenge
              </p>
            </div>

            <h2 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-5xl lg:text-[3.4rem]">
              Is Your Infrastructure
              <br />
              Ready for{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
                What&apos;s Next?
              </span>
            </h2>
          </div>

          <div className="lg:pb-1">
            <p className="max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
              Seiring berkembangnya sistem digital, kebutuhan infrastructure
              juga ikut meningkat. Tanpa fondasi yang reliable, performa,
              keamanan, dan scalability dapat menjadi tantangan.
            </p>
          </div>
        </div>

        {/* Challenge Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
          {challenges.map((item, index) => (
            <div
              key={item.number}
              className="challenge-card group relative overflow-hidden rounded-3xl border border-gray-300 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.07)] p-7 shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-gray-300 hover:shadow-[0_20px_50px_rgba(15,23,42,0.10)] sm:p-8"
              style={{
                animationDelay: `${index * 120}ms`,
              }}
            >
              {/* Card Glow */}
              <div
                className={`absolute -right-16 -top-16 h-36 w-36 rounded-full blur-3xl transition duration-500 group-hover:scale-150 ${
                  item.color === "emerald"
                    ? "bg-emerald-300/15"
                    : "bg-sky-300/15"
                }`}
              />

              {/* Number */}
              <div className="relative flex items-center justify-between">
                <span
                  className={`text-lg font-bold tracking-[0.08em] ${
                    item.color === "emerald"
                      ? "text-emerald-500"
                      : "text-sky-400"
                  }`}
                >
                  {item.number}
                </span>

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 group-hover:rotate-45 group-hover:scale-110 ${
                    item.color === "emerald"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-500"
                      : "border-sky-200 bg-sky-50 text-sky-400"
                  }`}
                >
                  <span className="text-base font-semibold">↗</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="relative mt-12">
                <h3 className="text-xl font-bold tracking-tight text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>

              {/* Bottom Accent */}
              <div
                className={`relative mt-8 h-1 rounded-full transition-all duration-500 group-hover:w-20 ${
                  item.color === "emerald"
                    ? "w-10 bg-emerald-500"
                    : "w-10 bg-sky-400"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Transition to Solution */}
        <div className="challenge-reveal relative mt-10 overflow-hidden rounded-3xl border border-gray-300/80 bg-gradient-to-r from-emerald-50/80 via-white to-sky-50/70 px-7 py-7 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:px-9">
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-500">
                The Need for a Better Foundation
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                Tantangan tersebut membutuhkan fondasi infrastructure yang mampu
                menjaga reliability, security, dan scalability tanpa menambah
                kompleksitas yang tidak perlu.
              </p>
            </div>

            <a
              href="#stress-free"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-600 sm:self-center"
            >
              Meet ARKNOVA
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
