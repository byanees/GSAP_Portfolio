import PageMeta from "@/seo/PageMeta";
import { graph, profilePageSchema } from "@/seo/schema";
import { ROUTE_META } from "@/seo/siteConfig";
import Certificates from "@/shared/sections/home/Certificates";
import ExperienceWheel from "@/shared/sections/home/ExperienceWheel";
import HirePass from "@/shared/sections/home/HirePass";
import OutsideWork from "@/shared/sections/home/OutsideWork";
import ReviewRope from "@/shared/sections/home/ReviewRope";
import StackSentence from "@/shared/sections/home/StackSentence";
import Summary from "@/shared/sections/home/Summary";
import SunHero from "@/shared/sections/home/SunHero";

export default function HomePage() {
    const { title, description } = ROUTE_META["/"];
    return (
        <>
            <PageMeta title={title} description={description} path="/" ogType="profile" jsonLd={graph(profilePageSchema(description))} />
            <SunHero />
            <Summary />
            <ExperienceWheel />
            <ReviewRope />
            <StackSentence />
            <Certificates />
            <OutsideWork />
            <HirePass />
        </>
    );
}
