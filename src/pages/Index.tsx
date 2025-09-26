import { useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ServiceTowersSection from "@/components/ServiceTowersSection";
import SOCSection from "@/components/SOCSection";
import OtherServicesSection from "@/components/OtherServicesSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  useEffect(() => {
    // Set dark theme by default
    document.documentElement.classList.add('dark');
    
    // Update document title and meta for SEO
    document.title = "Cybercept Cybersecurity - Professional Security Services & Solutions";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Leading cybersecurity company providing comprehensive protection strategies, SOC services, and expert security solutions tailored to your organization\'s needs.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main>
        <HeroSection />
        
        <section id="about">
          <AboutSection />
        </section>
        
        <section id="services">
          <ServicesSection />
        </section>
        
        <section id="solutions">
          <ServiceTowersSection />
        </section>
        
        <SOCSection />
        
        <OtherServicesSection />
        
        <section id="contact">
          <FooterSection />
        </section>
      </main>
    </div>
  );
};

export default Index;