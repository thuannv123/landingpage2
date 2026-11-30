import { Alumni } from "@/components/alumni";
import { Audience } from "@/components/audience";
import { Benefits } from "@/components/benefits";
import { Certificate } from "@/components/certificate";
import { Ecosystem } from "@/components/ecosystem";
import { Experts } from "@/components/experts";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Legal } from "@/components/legal";
import { MobileCta } from "@/components/mobile-cta";
import { Pricing } from "@/components/pricing";
import { Register } from "@/components/register";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Studio } from "@/components/studio";

/** Section order follows the client brief (S01–S15). */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="noi-dung">
        <Hero />
        <Benefits />
        <Alumni />
        <Legal />
        <Ecosystem />
        <Studio />
        <Experts />
        <Certificate />
        <Audience />
        <Pricing />
        <Faq />
        <Register />
      </main>
      <SiteFooter />
      <MobileCta />
      <Reveal />
    </>
  );
}
