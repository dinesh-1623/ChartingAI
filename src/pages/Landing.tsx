import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ValueCards } from "@/components/ValueCards";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet";

const Landing = () => {
  return (
    <>
      <Helmet>
        <title>Clinix Agent Hub - AI Agents for Healthcare</title>
        <meta
          name="description"
          content="AI agents that cut clicks, speed notes, and elevate patient care. Transform your healthcare workflow with intelligent automation."
        />
      </Helmet>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <ValueCards />
        <HowItWorks />
        <Footer />
      </div>
    </>
  );
};

export default Landing;
