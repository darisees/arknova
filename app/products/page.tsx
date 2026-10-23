import type { Metadata } from "next";
import ProductsHero from "@/components/products-hero";
import ProductsCapabilities from "@/components/products-capabilities";
import ProductsWorkflow from "@/components/products-workflow";
import FinalCTA from "@/components/final-cta";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Products | ARKNOVA",
  description:
    "Kenali konsep platform ARKNOVA untuk deployment aplikasi, orkestrasi container, dan pemantauan infrastruktur.",
};

export default function ProductsPage() {
  return (
    <>
      <main className="products-page">
        <ProductsHero />
        <ProductsCapabilities />
        <ProductsWorkflow />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
