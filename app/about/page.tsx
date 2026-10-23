import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import AboutHero from "@/components/about-hero";
import WhyArknova from "@/components/why-arknova";
import ArkNova from "@/components/ark-nova";
import Team from "@/components/team";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "About | ARKNOVA",
  description:
    "Pelajari visi, pendekatan, dan konsep di balik ARKNOVA dalam menghadirkan pengalaman pengelolaan infrastruktur aplikasi yang terintegrasi.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        <AboutHero />
        <WhyArknova />
        <ArkNova />
        <Team />
      </main>

      <Footer />
    </>
  );
}