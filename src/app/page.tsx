import { Atmosphere } from "@/components/effects/Atmosphere";
import { SiteNav } from "@/components/navigation/SiteNav";
import { Loader } from "@/components/sections/Loader";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Signature } from "@/components/sections/Signature";
import { Gallery } from "@/components/sections/Gallery";
import { Visit } from "@/components/sections/Visit";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { Scene } from "@/components/animations/Scene";
import { WhatsAppLauncher } from "@/components/contact/WhatsAppLauncher";
import { JsonLd } from "@/components/layout/JsonLd";
import { business } from "@/config/business";
import { canRender, isGateOpen, legalGates } from "@/config/legal";

export default function Home() {
  // Gates are read here, on the server; client components get plain flags only.
  const render = legalGates.productVisualization;
  const imagery = legalGates.productImagery;
  const product = canRender(render)
    ? { preview: !isGateOpen(render), modelUrl: isGateOpen(render) ? business.signatureProductModelUrl : null }
    : null;
  const reference = canRender(imagery) ? { preview: !isGateOpen(imagery) } : null;

  return (
    <>
      <Loader />
      <Atmosphere />
      <SiteNav />
      <main id="main" className="relative z-(--z-content)">
        <Hero />
        <Signature product={product} />
        <Scene id="story" aria-labelledby="story-title" density={0.28} tint={0.65}>
          <Manifesto />
        </Scene>
        <Scene id="gallery" aria-labelledby="gallery-title" density={0.3} tint={0.3}>
          <Gallery reference={reference} />
        </Scene>
        <Scene id="visit" aria-labelledby="visit-title" density={0.4} tint={0.5}>
          <Visit />
        </Scene>
        <Scene id="contact" aria-labelledby="contact-title" density={0.12} tint={0.7}>
          <Contact />
        </Scene>
      </main>
      <div className="relative z-(--z-content)">
        <Footer />
      </div>
      <WhatsAppLauncher />
      <JsonLd />
    </>
  );
}
