import { Atmosphere } from "@/components/effects/Atmosphere";
import { SiteNav } from "@/components/navigation/SiteNav";
import { Loader } from "@/components/sections/Loader";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Signature } from "@/components/sections/Signature";
import { Collection } from "@/components/sections/Collection";
import { Gallery } from "@/components/sections/Gallery";
import { Visit } from "@/components/sections/Visit";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { Scene } from "@/components/animations/Scene";
import { WhatsAppLauncher } from "@/components/contact/WhatsAppLauncher";
import { JsonLd } from "@/components/layout/JsonLd";

export default function Home() {
  return (
    <>
      <Loader />
      <Atmosphere />
      <SiteNav />
      <main id="main" className="relative z-(--z-content)">
        <Hero />
        <Signature />
        <Scene id="story" aria-labelledby="story-title" density={0.28} tint={0.65}>
          <Manifesto />
        </Scene>
        <Scene id="collection" aria-labelledby="collection-title" density={0.3} tint={0.3}>
          <Collection />
        </Scene>
        <Scene id="gallery" aria-labelledby="gallery-title" density={0.3} tint={0.45}>
          <Gallery />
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
