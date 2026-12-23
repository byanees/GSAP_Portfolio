import { useCallback, useRef } from "react";
import { SOCIALS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { CopyIcon, OutIcon } from "@/shared/elements/icons";
import { SocialLink } from "@/shared/elements/SocialLinks";
import { useCopyEmail } from "@/shared/hooks/useBriefly";
import Letter from "./Letter";

/** The hover colour of each row, from the truck's paint. */
const PAINT = ["kb", "kt", "kr", "ky"];

function Details() {
    const [email, copyEmail] = useCopyEmail();
    return (
        <ul className="side">
            <li>
                <button type="button" className="sgn" aria-label={`Copy ${PROFILE.email}`} onClick={copyEmail}>
                    <b aria-live="polite">{email}</b>
                    <CopyIcon />
                </button>
            </li>
            <li>
                <a href={PROFILE.phoneHref}>
                    <b>{PROFILE.phone}</b>
                    <OutIcon />
                </a>
            </li>
            {SOCIALS.map(({ label, href }, i) => (
                <li key={label} className={PAINT[i]}>
                    <SocialLink label={label} href={href}>
                        {(text) => (
                            <>
                                <b>{text}</b>
                                <OutIcon />
                            </>
                        )}
                    </SocialLink>
                </li>
            ))}
            <li className="cty">{PROFILE.location}</li>
        </ul>
    );
}

/** The letter and the details in a frame of painted tiles. */
export default function ContactFrame() {
    const frame = useRef<HTMLDivElement>(null);
    // By hand, so that a second message runs the tiles again.
    const celebrate = useCallback(() => {
        const el = frame.current;
        if (!el) return;
        el.classList.remove("sent");
        void el.offsetWidth;
        el.classList.add("sent");
    }, []);
    return (
        <div ref={frame} className="cf">
            {["s0", "k0", "s1", "k1", "s2", "k2", "s3", "k3"].map((side) => (
                <i key={side} className={`sq ${side}`} aria-hidden="true" />
            ))}
            <div className="inn">
                <Letter onSent={celebrate} />
                <Details />
            </div>
        </div>
    );
}
