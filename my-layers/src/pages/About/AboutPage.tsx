import { useState, useEffect } from "react";
import { Hero } from "./Hero";
import { Counters } from "./Counters";
import { Projects } from "./Projects";
import { ProjImages } from "./ProjImages";
import { Experience } from "./Experience";
import { TechSkills } from "./TechSkills";
import { Certifications } from "./Certifications";
import { FunStats } from "./FunStats";
import { Contact } from "../Contact/ContactPage";
import { Education } from "./Education";
import { QRCodes } from "./QRCodes";
import { ProfileCard } from "./ProfileCard";
import { SanskritSloka } from "./SanskritSloka";
import { AboutMe } from "./AboutMe";
import { Footer } from "./Footer";
import { Name } from "./Name";
import { PreFooter } from "./PreFooter";
import { ChatWidget } from "../../components/ChatWidget";
import { AboutLoader } from "../../components/loaders/AboutLoader";
import { Sidebar } from "./Sidebar";
import { SectionDivider } from "../../components/SectionDivider";
import SEO from "../../components/SEO";

const AboutPage = () => {
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Switch z-index when Hero is fully covered by content (after 1 viewport height)
      const shouldBeVisible = window.scrollY < window.innerHeight;
      setIsHeroVisible(shouldBeVisible);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.1 } // Trigger when 10% of footer is visible
    );

    const footerElement = document.getElementById('footer-trigger');
    if (footerElement) {
      observer.observe(footerElement);
    }

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (footerElement) observer.unobserve(footerElement);
    };
  }, [isLoading]); // Re-run when loading finishes to ensure elements exist

  if (isLoading) {
    return <AboutLoader />;
  }

  return (
    <div className="min-h-screen bg-black relative">
      <SEO
        title="Agentic AI Engineer | Anurag Srivastav Thammera"
        description="Learn more about Anurag Srivastav Thammera (born 4th Jan 2004), an Agentic AI Engineer specializing in autonomous agents, React, Python, and Deep Learning."
        image="https://anuragsrivastavthammera.me/Images/Anurag-Srivastav-Thammera-ProfilePicture.png"
        keywords="Anurag Srivastav Thammera, Agentic AI Engineer, Autonomous Agents, AI Development, Deep Learning, React Developer, Python Developer, Thammera Anurag Age"
        schema={{
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Anurag Srivastav Thammera",
          "url": "https://anuragsrivastavthammera.me/about",
          "image": "https://anuragsrivastavthammera.me/Images/Anurag-Srivastav-Thammera-ProfilePicture.png",
          "birthDate": "2004-01-04",
          "sameAs": [
            "https://www.linkedin.com/in/anuragsrivatsav/",
            "https://x.com/ThammeraAnurag",
            "https://github.com/Anurag-Srivastav-Thammera",
            "https://www.instagram.com/anuragsrivatsav4/",
            "https://medium.com/@anuragsrivastavthammera"
          ],
          "jobTitle": "Agentic AI Engineer & Founder",
          "worksFor": [
            {
              "@type": "Organization",
              "name": "KrAIonyX",
              "url": "https://anuragsrivastavthammera.me/company",
              "logo": "https://www.kraionyx.com/kraionyx-logo-black.png",
              "sameAs": [
                "https://kraionyx.com/",
                "https://www.linkedin.com/company/kraionyx",
                "https://x.com/kraionyxai"
              ]
            }
          ]
        }}
      />
      <Sidebar shouldClose={isFooterVisible} />

      {/* Sticky Hero Section */}
      <div id="hero" className={`sticky top-0 h-screen transition-z-index duration-0 ${isHeroVisible ? 'z-1' : '-z-10'}`}>
        <Hero />
      </div>

      {/* Scrollable Content */}
      <div className="relative z-10 bg-black mb-[250px] shadow-2xl">
        <SanskritSloka />
        <SectionDivider />

        <div id="about">
          <AboutMe />
        </div>
        <SectionDivider />

        <Counters />
        <SectionDivider />

        <div id="projects">
          <Projects />
          <ProjImages />
        </div>
        <SectionDivider />

        <div id="education">
          <Education />
        </div>
        <SectionDivider />

        <div id="experience">
          <Experience />
        </div>
        <SectionDivider />

        <div id="skills">
          <TechSkills />
          <SectionDivider />
          <Certifications />
          <SectionDivider />
          <div id="connect" className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-7xl mx-auto divide-y lg:divide-y-0 lg:divide-x divide-white/5">
            <div className="w-full h-full flex items-center justify-center py-12 lg:py-24 px-4 lg:px-12">
              <QRCodes />
            </div>
            <div className="w-full h-full flex items-center justify-center py-12 lg:py-24 px-4 lg:px-12">
              <ProfileCard />
            </div>
          </div>
          <SectionDivider />
          <FunStats />
        </div>
        <SectionDivider />

        <div id="contact">
          <Contact />
        </div>


        <PreFooter />
        <div id="footer-trigger">
          <Footer />
        </div>
      </div>

      {/* Fixed Footer Name */}
      <div className={`fixed bottom-0 left-0 right-0 z-0 h-[250px] transition-opacity duration-300 ${isHeroVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <Name />
      </div>

      <ChatWidget persona="engineer" isHidden={isFooterVisible} />
    </div>
  );
};

export default AboutPage;
