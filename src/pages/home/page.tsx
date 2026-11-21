import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import { useSeo } from "@/lib/seo";
import HeroSection from "./components/HeroSection";
import CategoriesSection from "./components/CategoriesSection";
import FeaturedProducts from "./components/FeaturedProducts";
import TrustSection from "./components/TrustSection";
import HomeFaqSection from "./components/HomeFaqSection";
import BlogSection from "./components/BlogSection";
import CtaSection from "./components/CtaSection";
import SeoSection from "./components/SeoSection";

export default function Home() {
  useSeo({
    title: "Örümcek Stand, Roll Up Banner, Lightbox | Display Ürünler",
    description: "Türkiye geneli örümcek stand, roll up banner, lightbox tabela, kumaş stand ve fuar standı üreticisi. 2-5 gün üretim, 81 ile teslimat. Hemen teklif alın.",
    path: "/",
    rawTitle: true,
  });
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CategoriesSection />
        <FeaturedProducts />
        <TrustSection />
        <SeoSection />
        <HomeFaqSection />
        <BlogSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
