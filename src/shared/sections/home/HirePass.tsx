import { AVAILABILITY } from "@/data/availability";
import { CTA } from "@/data/navigation";
import { HIRE } from "@/data/pages/site";
import { PROFILE } from "@/data/profile";
import { GoIcon, SaveIcon } from "@/shared/elements/icons";
import PillLink from "@/shared/elements/PillLink";

/** Availability, drawn as a boarding pass from Islamabad to your team. */
export default function HirePass() {
    const { title, description, route, details } = AVAILABILITY.fullTime;
    return (
        <section className="sec" id="hire">
            <h2 className="h2">{HIRE.title}</h2>
            <p className="sub">{description}</p>
            <div className="pass">
                <div className="pm">
                    <p className="top">
                        <span>{PROFILE.name}</span>
                        <span>{title}</span>
                    </p>
                    <div className="route">
                        <div>
                            <b>{route.from.code}</b>
                            <span>{route.from.label}</span>
                        </div>
                        <svg viewBox="0 0 300 60" aria-hidden="true">
                            <path
                                d="M4 50Q150 -24 296 50"
                                fill="none"
                                stroke="#8a8a8a"
                                strokeWidth="2"
                                strokeDasharray="2 8"
                                strokeLinecap="round"
                            />
                            <path d="m162 13-21-11-5 1 10 11-11 1-6-5-4 1 5 8 37 0c4 0 4-4-5-6Z" fill="#00d4aa" />
                        </svg>
                        <div>
                            <b>{route.to.code}</b>
                            <span>{route.to.label}</span>
                        </div>
                    </div>
                    <div className="dt">
                        {details.map((d) => (
                            <div key={d.label}>
                                <span>{d.label}</span>
                                <b>{d.value}</b>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="stub">
                    <span className="bars" />
                    <PillLink kind="b1" to="/contact" label={CTA.getInTouch} icon={<GoIcon />} />
                    <PillLink kind="b2" href={PROFILE.cvUrl} label={CTA.downloadCv} icon={<SaveIcon />} />
                </div>
            </div>
        </section>
    );
}
