import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { SectionCompare } from "@/components/section-compare";
import { SectionCli } from "@/components/section-cli";
import { SectionSchema } from "@/components/section-schema";
import { SectionCta } from "@/components/section-cta";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <SectionCompare />
        <SectionCli />
        <SectionSchema />
        <SectionCta />
      </main>
      <SiteFooter />
    </>
  );
}
