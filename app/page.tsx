"use client"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/sections/hero-section"
import ResumeBuilderSection from "@/components/sections/resume-builder-section"
import InterviewSection from "@/components/sections/interview-section"
import JobPortalSection from "@/components/sections/job-portal-section"
import PricingSection from "@/components/sections/pricing-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <ResumeBuilderSection />
      <InterviewSection />
      <JobPortalSection />
      <PricingSection />
      <Footer />
    </main>
  )
}
