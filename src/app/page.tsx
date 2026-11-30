import { Contact } from "@/components/Contact";
import { DemoBanner } from "@/components/DemoBanner";
import { EstimateForm } from "@/components/EstimateForm";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Process } from "@/components/Process";
import { ServiceArea } from "@/components/ServiceArea";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteProvider } from "@/components/SiteProvider";
import { SkipLink } from "@/components/SkipLink";

export default function Home() {
  return (
    <SiteProvider>
      <SkipLink />
      <DemoBanner />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <Process />
        <EstimateForm />
        <ServiceArea />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </SiteProvider>
  );
}
