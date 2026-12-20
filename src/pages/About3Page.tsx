import PageMeta from "@/seo/PageMeta";
import { ROUTE_META } from "@/seo/siteConfig";
import { breadcrumbSchema, faqPageSchema, graph, profilePageSchema } from "@/seo/schema";
import { crumbFor } from "@/data/navigation";
import { FAQ } from "@/data/pages/about";
import AboutCredentials from "@/shared/sections/dev/AboutCredentials";
import AboutExperience from "@/shared/sections/dev/AboutExperience";
import AboutFaq from "@/shared/sections/dev/AboutFaq";
import AboutHero from "@/shared/sections/dev/AboutHero";
import AboutStack from "@/shared/sections/dev/AboutStack";
import AboutOutside from "@/shared/sections/dev/AboutOutside";
import WorkWithMe from "@/shared/sections/dev/WorkWithMe";
import AboutToolRail from "@/shared/sections/dev/AboutToolRail";

export default function About3Page() {
  return (
    <>
      <PageMeta
        title={ROUTE_META["/about"].title}
        description={ROUTE_META["/about"].description}
        path="/about"
        ogType="profile"
        jsonLd={graph(
          profilePageSchema(),
          faqPageSchema("/about", FAQ),
          breadcrumbSchema([{ name: crumbFor("/about"), path: "/about" }]),
        )}
      />
      <AboutHero />
      <AboutToolRail />
      <AboutExperience />
      <AboutStack />
      <AboutCredentials />
      <AboutOutside />
      <WorkWithMe />
      <AboutFaq />
    </>
  );
}
