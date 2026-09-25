import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import InfrastructureChallenge from "@/components/infrastructure-challenge";
import StressFreeInfrastructure from "@/components/stress-free-infrastructure";
import FocusOnWhatMatters from "@/components/focus-on-what-matters";
import HowArknovaWorks from "@/components/how-arknova-works";
import TechnologyStack from "@/components/technology-stack";
import FAQ from "@/components/faq";
import FinalCTA from "@/components/final-cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <InfrastructureChallenge />
      <StressFreeInfrastructure />
      <FocusOnWhatMatters />
      <HowArknovaWorks />
      <TechnologyStack />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}