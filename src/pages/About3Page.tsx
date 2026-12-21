import PageMeta from "@/seo/PageMeta";
import { ROUTE_META } from "@/seo/siteConfig";
import { faqPageSchema, graph, profilePageSchema } from "@/seo/schema";
import { FAQ } from "@/data/pages/about";
import AboutCredentials from "@/shared/sections/dev/AboutCredentials";
import AboutExperience from "@/shared/sections/dev/AboutExperience";
import AboutFaq from "@/shared/sections/dev/AboutFaq";
import AboutHero from "@/shared/sections/dev/AboutHero";
import AboutStack from "@/shared/sections/dev/AboutStack";
import AboutOutside from "@/shared/sections/dev/AboutOutside";
import Recommendations from "@/shared/sections/dev/Recommendations";
import WorkWithMe from "@/shared/sections/dev/WorkWithMe";
import AboutToolRail from "@/shared/sections/dev/AboutToolRail";
import MotionReel from "@/shared/motion/reel/MotionReel";

/** The home page: who I am, the work behind it, who vouches for it, and how
 *  to hire me. It replaced the old home page (Home16Page, kept unrouted). */
export default function About3Page() {
  const meta = ROUTE_META["/"];
  return (
    <>
      <PageMeta
        title={meta.title}
        description={meta.description}
        path="/"
        ogType="profile"
        jsonLd={graph(profilePageSchema(meta.description), faqPageSchema("/", FAQ))}
      />
      <AboutHero />
      <AboutToolRail />
      <AboutExperience />
      <Recommendations />
      <AboutStack />
      <AboutCredentials />
      <AboutOutside />
      <WorkWithMe />
      <AboutFaq />
      <MotionReel />
    </>
  );
}
