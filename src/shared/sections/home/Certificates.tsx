import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CREDENTIALS as COPY } from "@/data/pages/site";
import { CERTIFICATIONS, type Certificate, EDUCATION } from "@/data/profile";
import { shortDate } from "@/data/posts";
import { ChevronDownIcon } from "@/shared/elements/icons";

/* The issuers' marks for the seals: Claude's, and a shield for MetaCompliance. */
const CLAUDE_MARK =
    "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";
const SHIELD =
    "M12 1.5 3.5 4.6v6.6c0 5.2 3.6 9.6 8.5 11.3 4.9-1.7 8.5-6.1 8.5-11.3V4.6L12 1.5Zm-1.3 14.6-3.8-3.8 1.6-1.6 2.2 2.2 4.8-4.8 1.6 1.6-6.4 6.4Z";

/** Sheet colours, taken from the certificates themselves. An issuer's papers
 *  take turns, so two of them never sit side by side in the same colour. */
const TONES: Record<string, string[]> = {
    Anthropic: ["clay", "sage"],
    MetaCompliance: ["navy", "cyan"],
};

const toneOf = (cert: Certificate) => {
    const tones = TONES[cert.issuer] ?? ["navy"];
    return tones[CERTIFICATIONS.filter((c) => c.issuer === cert.issuer).indexOf(cert) % tones.length];
};

/** How many papers show at first: two rows, or five on a phone. When there are
 *  more, the last place goes to the "show all" paper. */
function useRoom(papers: RefObject<HTMLDivElement | null>) {
    const [room, setRoom] = useState(Number.POSITIVE_INFINITY);
    useLayoutEffect(() => {
        const box = papers.current;
        if (!box) return;
        const measure = () => {
            const columns = getComputedStyle(box).gridTemplateColumns.split(" ").length;
            setRoom(columns < 2 ? 5 : Math.max(6, columns * 2));
        };
        const watch = new ResizeObserver(measure);
        watch.observe(box);
        measure();
        return () => watch.disconnect();
    }, [papers]);
    return room;
}

export default function Certificates() {
    const papers = useRef<HTMLDivElement>(null);
    const room = useRoom(papers);
    const [all, setAll] = useState(false);
    /** The paper to move to once the rest are open. */
    const next = useRef<number | null>(null);
    const total = CERTIFICATIONS.length;
    const cut = !all && total > room;
    const shown = cut ? room - 1 : total;

    useEffect(() => {
        if (!all || next.current === null) return;
        papers.current?.querySelectorAll<HTMLElement>("a")[next.current]?.focus({ preventScroll: true });
        next.current = null;
    }, [all]);

    return (
        <section className="sec" id="certificates">
            <h2 className="h2">{COPY.title}</h2>
            <div className="tray">
                <div ref={papers} className="papers">
                    {CERTIFICATIONS.slice(0, shown).map((cert) => (
                        <a key={cert.url} className={`paper ${toneOf(cert)}`} href={cert.url} target="_blank" rel="noopener noreferrer">
                            <i className="seal">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path fill="currentColor" d={cert.issuer === "Anthropic" ? CLAUDE_MARK : SHIELD} />
                                </svg>
                            </i>
                            <span>{cert.issuer}</span>
                            <span>{shortDate(cert.issued)}</span>
                            <b>{cert.name}</b>
                            <em>{cert.url.endsWith(".pdf") ? `${COPY.verify} (PDF)` : COPY.verify}</em>
                        </a>
                    ))}
                    {cut ? (
                        <button
                            type="button"
                            className="paper rest"
                            onClick={() => {
                                next.current = shown;
                                setAll(true);
                            }}
                        >
                            <strong>{COPY.more(total - shown)}</strong>
                            <u>
                                {COPY.showAll(total)}
                                <ChevronDownIcon />
                            </u>
                        </button>
                    ) : null}
                </div>
                <div className="pocket">
                    <img
                        src="/assets/imgs/orgs/comsats-seal.webp"
                        alt={`${EDUCATION.school} seal`}
                        width={100}
                        height={100}
                        loading="lazy"
                    />
                    <div>
                        <h3>{EDUCATION.degree}</h3>
                        <p>{EDUCATION.school}</p>
                    </div>
                    <p>{EDUCATION.coursework.join(", ")}</p>
                </div>
            </div>
        </section>
    );
}
