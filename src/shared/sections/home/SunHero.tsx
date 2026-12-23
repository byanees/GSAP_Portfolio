import { useRef } from "react";
import { HERO } from "@/data/pages/site";
import { CTA } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { GoIcon, SaveIcon } from "@/shared/elements/icons";
import PillLink from "@/shared/elements/PillLink";
import { useMotion } from "@/shared/motion/scope";
import { dragTheSun } from "./sunMotion";

const ART = "/assets/imgs/hero";
const [FIRST, LAST] = PROFILE.name.split(" ");

/** The photo, the name behind his head, and the sun over Islamabad. The time is
 *  written by the script: the page is built once and read at any hour. */
export default function SunHero() {
    const sky = useRef<HTMLDivElement>(null);
    useMotion(sky, dragTheSun);

    return (
        <section className="hero">
            <div ref={sky} className="sky">
                <div className="lay day">
                    <img src={`${ART}/day.webp`} alt={HERO.photo} width="2400" height="1050" fetchPriority="high" />
                    <img className="ext" src={`${ART}/day.webp`} alt="" />
                </div>
                <div className="lay night night-photo">
                    <img src={`${ART}/night.webp`} alt="" />
                    <img className="ext" src={`${ART}/night.webp`} alt="" />
                </div>
                <svg className="arc" aria-hidden="true">
                    <path
                        fill="none"
                        stroke="currentColor"
                        strokeOpacity=".45"
                        strokeWidth="1.5"
                        strokeDasharray="2 7"
                        strokeLinecap="round"
                    />
                </svg>
                <button
                    type="button"
                    className="sun"
                    role="slider"
                    aria-label={`Time in ${PROFILE.city}`}
                    aria-valuemin={0}
                    aria-valuemax={1439}
                    aria-valuenow={720}
                />
                <h1 className="name">
                    <span>{FIRST}</span> <span>{LAST}</span>
                </h1>
                {/* The same photo cut round him, so the name passes behind. */}
                <div className="lay day-cut">
                    <img src={`${ART}/day-cut.webp`} alt="" />
                </div>
                <div className="lay night night-cut">
                    <img src={`${ART}/night-cut.webp`} alt="" />
                </div>
                <div className="scr" />
                <p className="time">
                    <strong>{PROFILE.location}</strong>
                    <span>{HERO.hint}</span>
                </p>
                <div className="info">
                    <p className="role">{PROFILE.role}</p>
                    <p className="lead">{HERO.lead}</p>
                    <div className="acts">
                        <PillLink kind="b1" to="/portfolio" label={CTA.viewCaseStudies} icon={<GoIcon />} />
                        <PillLink kind="b2" href={PROFILE.cvUrl} label={CTA.downloadCv} icon={<SaveIcon />} />
                    </div>
                </div>
            </div>
        </section>
    );
}
