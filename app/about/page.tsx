import Navbar from "@/components/navbar";
import AboutHero from "@/components/about-hero";
import WhyArknova from "@/components/why-arknova";
import ArkNova from "@/components/ark-nova";
import Team from "@/components/team";
import Footer from "@/components/footer";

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