import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesOverview from "./components/ServicesOverview";
import SoftwareDevelopment from "./components/SoftwareDevelopment";
import MarketingServices from "./components/MarketingServices";
import CaseStudies from "./components/CaseStudies";
import Process from "./components/Process";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <ServicesOverview />
        <SoftwareDevelopment />
        <MarketingServices />
        <CaseStudies />
        <Process />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;