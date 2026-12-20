import { Link } from "react-router-dom";
import { AVAILABILITY } from "@/data/availability";
import { CTA } from "@/data/navigation";
import { ABOUT } from "@/data/pages/about";
import { PROFILE } from "@/data/profile";
import Eyebrow from "./Eyebrow";

/** The hiring pitch as a boarding pass: where I am, where I could be working,
 *  and what it takes, with the two actions on the tear-off stub. */
export default function WorkWithMe() {
    const { title, description, route, details } = AVAILABILITY.fullTime;
    return (
        <section id="work-with-me" className="work-with-me pt-120 pb-120 border-top-100" aria-labelledby="hire-title">
            <div className="container">
                <div className="row g-4 align-items-end pb-40">
                    <div className="col-lg-6">
                        <Eyebrow>{ABOUT.workWithMe.eyebrow}</Eyebrow>
                        <h2 id="hire-title" className="h3 mb-0">
                            {ABOUT.workWithMe.title}
                        </h2>
                    </div>
                    <div className="col-lg-5 ms-auto">
                        <p className="section-lead neutral-500 mb-0">{description}</p>
                    </div>
                </div>

                <div className="pass" data-reveal>
                    <div className="pass__main">
                        <p className="pass__top">
                            <span>{PROFILE.name}</span>
                            <span>{title}</span>
                        </p>

                        <div className="pass__route">
                            <p className="pass__stop">
                                <strong aria-hidden="true">{route.from.code}</strong>
                                <span>{route.from.label}</span>
                            </p>
                            <svg className="pass__path" viewBox="0 0 300 60" aria-hidden="true">
                                <path d="M4 50Q150 -24 296 50" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
                                <path className="pass__plane" d="m162 13-21-11-5 1 10 11-11 1-6-5-4 1 5 8 37 0c4 0 4-4-5-6Z" fill="#00d4aa" />
                            </svg>
                            <span className="visually-hidden">to</span>
                            <p className="pass__stop pass__stop--to">
                                <strong aria-hidden="true">{route.to.code}</strong>
                                <span>{route.to.label}</span>
                            </p>
                        </div>

                        <dl className="pass__details">
                            {details.map((d) => (
                                <div key={d.label}>
                                    <dt>{d.label}</dt>
                                    <dd>{d.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="pass__stub">
                        <span className="pass__bars" aria-hidden="true" />
                        <Link to="/contact" className="pass__btn pass__btn--solid">
                            {CTA.getInTouch}
                        </Link>
                        <a href={PROFILE.cvUrl} download className="pass__btn">
                            {CTA.downloadCv}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
