import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import WhatsAppFloat from "@/components/feature/WhatsAppFloat";
import HeroSection from "./components/HeroSection";
import CategoriesSection from "./components/CategoriesSection";
import FeaturedProducts from "./components/FeaturedProducts";
import TrustSection from "./components/TrustSection";
import HomeFaqSection from "./components/HomeFaqSection";
import BlogSection from "./components/BlogSection";
import CtaSection from "./components/CtaSection";
import SeoSection from "./components/SeoSection";

export default function Home() {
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
