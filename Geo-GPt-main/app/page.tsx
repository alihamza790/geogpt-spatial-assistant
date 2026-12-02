import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/NavigationBar";
import { CTADemo } from "@/components/CTA";
import FAQSection from "@/components/FAQ";
import FeaturesSection from "@/components/Features";
import UseCases from "@/components/UseCases";
import StudentBenefits from "@/components/StudentBenefits";
import Methodology from "@/components/Methodology";
import OpenScience from "@/components/OpenScience";
import TestimonialsSection from "@/components/TestimonialSection";
import { FooterSection } from "@/components/footer-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <UseCases />
      <StudentBenefits />
      <Methodology />
      <OpenScience />
      <FAQSection />
      <CTADemo />
      <FooterSection />
    </>
  );
}