import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { TrustSection } from "./TrustSection";
import { Features } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { ProductDemo } from "./ProductDemo";
import { Benefits } from "./Benefits";
import { Pricing } from "./Pricing";
import { Testimonials } from "./Testimonials";
import { CTASection } from "./CTASection";
import { Footer } from "./Footer";

export function LandingPage() {
  return (
    <div className="bg-white text-slate-900">
      <Navbar />
      <Hero />
      <TrustSection />
      <Features />
      <HowItWorks />
      <ProductDemo />
      <Benefits />
      <Pricing />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}
