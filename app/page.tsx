import { Benefits } from "@/components/benefits";
import { Certificate } from "@/components/certificate";
import { Courses } from "@/components/courses";
import { Experts } from "@/components/experts";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { MobileCta } from "@/components/mobile-cta";
import { Offer } from "@/components/offer";
import { Reasons } from "@/components/reasons";
import { Register } from "@/components/register";
import { Reveal } from "@/components/reveal";
import { Roadmap } from "@/components/roadmap";
import { Showcase } from "@/components/showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/**
 * Section order follows the client brief (S01–S15).
 * S08 uses AI work samples from the TV Netviet YouTube playlist.
 * S14 (thank-you page) is handled by the Google Form's confirmation message.
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="noi-dung">
        <Hero />
        <Courses />
        <Reasons />
        <Benefits />
        <Roadmap />
        <Experts />
        <Showcase />
        <Certificate />
        <Offer />
        <Faq />
        <Register />
      </main>
      <SiteFooter />
      <MobileCta />
      <Reveal />
    </>
  );
}
