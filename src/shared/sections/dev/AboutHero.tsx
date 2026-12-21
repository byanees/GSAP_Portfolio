import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import { CTA } from "@/data/navigation";
import { ABOUT } from "@/data/pages/about";
import { PROFILE } from "@/data/profile";
import ReelReplayButton from "@/shared/motion/reel/ReelReplayButton";
import AboutPortrait from "./AboutPortrait";
import HeroButtonContent from "./HeroButton";
import { ARROW_SVG, DOWNLOAD_SVG } from "./icons";

/** The home page opens here: name, role, the way into the work, and the CV. */
export default function AboutHero() {
    return (
        <section className="sec-1-about pt-150 overflow-hidden">
            <div className="container pb-70">
                <div className="row align-items-end g-4">
                    <div className="col-xxl-7 col-lg-8">
                        <h1 className="section-title fw-500 fz-ds-1 lh-1 reveal-text">
                            <span className="h1-kicker">{ABOUT.hero.kicker}</span>
                            <RevealText>{ABOUT.hero.title}</RevealText>
                        </h1>
                        <p className="mb-0 fz-font-lg neutral-900">{PROFILE.aboutLead}</p>
                    </div>
                    <div className="col-12">
                        <div className="hero-actions hero-actions--light">
                            <Link to="/portfolio" className="hero-btn hero-btn--primary">
                                <HeroButtonContent label={CTA.viewCaseStudies} icon={ARROW_SVG} />
                            </Link>
                            <a href={PROFILE.cvUrl} download className="hero-btn hero-btn--secondary">
                                <HeroButtonContent label={CTA.downloadCv} icon={DOWNLOAD_SVG} />
                            </a>
                            <ReelReplayButton />
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <AboutPortrait />
            </div>

            <div className="container pt-60">
                <p className="about-summary mb-0">{PROFILE.summary}</p>
            </div>
        </section>
    );
}
