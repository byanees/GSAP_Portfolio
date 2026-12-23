import { type CSSProperties, useRef } from "react";
import stringsTall from "@/art/truck-strings-tall.svg?raw";
import stringsWide from "@/art/truck-strings-wide.svg?raw";
import { SOCIALS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { SocialLink } from "@/shared/elements/SocialLinks";
import { useCopyEmail } from "@/shared/hooks/useBriefly";
import { useMotion } from "@/shared/motion/scope";
import { driveTruck } from "./truckMotion";

const ART = "/assets/imgs/truck";

/** Where each painted name board sits: across the side of the wide truck, and
 *  two by two on the tall one that phones and tablets get. */
const BOARDS = [
    { "--x": "42.04%", "--sx": "50.71%", "--sy": "40.51%" },
    { "--x": "58.01%", "--sx": "81.57%", "--sy": "40.51%" },
    { "--x": "73.98%", "--sx": "50.71%", "--sy": "54.68%" },
    { "--x": "89.95%", "--sx": "81.57%", "--sy": "54.68%" },
] as CSSProperties[];

/** The home page's footer: a painted Pakistani truck, still on the road. */
export default function TruckFooter() {
    const root = useRef<HTMLElement>(null);
    const [email, copy] = useCopyEmail();
    useMotion(root, driveTruck);

    // The headlights flash and the truck nods when the address is copied.
    const onCopy = async () => {
        const copied = await copy();
        const footer = root.current;
        if (!copied || !footer) return;
        footer.classList.remove("flash");
        void footer.offsetWidth;
        footer.classList.add("flash");
    };

    return (
        <footer ref={root} className="truck">
            <div className="crown" aria-hidden="true">
                <img className="wd" src={`${ART}/arch.svg`} alt="" loading="lazy" />
                <img src={`${ART}/arch-mid.svg`} alt="" loading="lazy" />
                <img className="wd" src={`${ART}/arch.svg`} alt="" loading="lazy" />
                <img className="fin f1" src={`${ART}/finial.svg`} alt="" loading="lazy" />
                <img className="fin f2" src={`${ART}/finial.svg`} alt="" loading="lazy" />
            </div>
            <div className="tb" />
            <div className="tg" />
            <div className="bay">
                <i className="tv" />
                <div className="yard">
                    <i className="moon2" />
                    <div className="hills" />
                    <div className="tside">
                        <div className="bodyw">
                            <i className="beam" />
                            <picture>
                                <source media="(max-width:1000px)" srcSet={`${ART}/tall.svg`} />
                                <img
                                    className="art"
                                    src={`${ART}/side.svg`}
                                    alt="A painted Pakistani truck, seen from the side"
                                    loading="lazy"
                                />
                            </picture>
                            <div className="labs">
                                {SOCIALS.map((s, i) => (
                                    <SocialLink key={s.label} {...s} style={BOARDS[i]} />
                                ))}
                            </div>
                            <svg
                                className="hg hs"
                                viewBox="0 0 1400 560"
                                aria-hidden="true"
                                dangerouslySetInnerHTML={{ __html: stringsWide }}
                            />
                            <svg
                                className="hg ht"
                                viewBox="0 0 700 748"
                                aria-hidden="true"
                                dangerouslySetInnerHTML={{ __html: stringsTall }}
                            />
                            <button type="button" className="sign" onClick={onCopy} aria-label={`Copy ${PROFILE.email}`}>
                                <span aria-live="polite">{email}</span>
                            </button>
                        </div>
                        <img className="wh w1" src={`${ART}/wheel.svg`} alt="" loading="lazy" />
                        <img className="wh w2" src={`${ART}/wheel.svg`} alt="" loading="lazy" />
                    </div>
                    <div className="road">
                        <i />
                        <button type="button" id="brake" aria-pressed="false">
                            Stop the truck
                        </button>
                    </div>
                    <img className="cn l" src={`${ART}/corner.svg`} alt="" loading="lazy" />
                    <img className="cn r" src={`${ART}/corner.svg`} alt="" loading="lazy" />
                </div>
                <i className="tv" />
            </div>
            <div className="tg" />
            <div className="tb" />
        </footer>
    );
}
