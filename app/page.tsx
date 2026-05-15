"use client";

import { Navbar } from "@/app/_components/layout/Navbar";
import { Footer } from "@/app/_components/layout/Footer";
import { Hero } from "@/app/_components/sections/Hero";
import { ProblemSection } from "@/app/_components/sections/ProblemSection";
import { LifecycleSection } from "@/app/_components/sections/LifecycleSection";
import { SecurityBanner } from "@/app/_components/sections/SecurityBanner";
import { FeaturesSection } from "@/app/_components/sections/FeaturesSection";
import { HowItWorks } from "@/app/_components/sections/HowItWorks";
import { ComparisonSection } from "@/app/_components/sections/ComparisonSection";
import { CustomisationSection } from "@/app/_components/sections/CustomisationSection";
import { IndustriesSection } from "@/app/_components/sections/IndustriesSection";
import { TestimonialsSection } from "@/app/_components/sections/TestimonialsSection";
import { MoreAssetManagement } from "@/app/_components/sections/MoreAssetManagement";
import { FAQSection } from "@/app/_components/sections/FAQSection";
import ContactForm from "@/app/_components/layout/Contact";
import { FinalCTA } from "@/app/_components/sections/FinalCTA";
import { BlogSection } from "@/app/_components/sections/BlogSection";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProblemSection />
      <LifecycleSection />
      <SecurityBanner />
      <FeaturesSection />
      <HowItWorks />
      <ComparisonSection />
      <CustomisationSection />
      <IndustriesSection />
      <TestimonialsSection />
      <MoreAssetManagement />
      <FAQSection />
      <FinalCTA />
      <BlogSection />
      <ContactForm />
      <Footer />
    </main>
  );
}
