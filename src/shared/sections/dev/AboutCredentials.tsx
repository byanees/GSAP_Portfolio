import { ABOUT } from "@/data/pages/about";
import { CERTIFICATIONS, EDUCATION, LANGUAGES, type Certificate } from "@/data/profile";
import Eyebrow from "./Eyebrow";
import { ARROW_SVG } from "./icons";

const COPY = ABOUT.credentials;

/** Colors from the certificates themselves: Anthropic prints on clay and sage,
 *  MetaCompliance in navy and cyan. Full class names, so the CSS purge can see
 *  them. */
const TONES: Record<string, string[]> = {
    Anthropic: ["cert--clay", "cert--sage"],
    MetaCompliance: ["cert--navy", "cert--cyan"],
};

/** The Claude mark, from simple-icons (CC0). */
const CLAUDE_MARK =
    "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";

/** A shield, for the security courses. */
const SHIELD = "M12 1.5 3.5 4.6v6.6c0 5.2 3.6 9.6 8.5 11.3 4.9-1.7 8.5-6.1 8.5-11.3V4.6L12 1.5Zm-1.3 14.6-3.8-3.8 1.6-1.6 2.2 2.2 4.8-4.8 1.6 1.6-6.4 6.4Z";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** A certificate anyone can check: the whole card opens the proof. */
function CertificateCard({ cert, tone }: { cert: Certificate; tone: string }) {
    return (
        <a className={`cert ${tone}`} href={cert.url} target="_blank" rel="noopener noreferrer">
            <span className="cert__head">
                <span className="cert__kind">{COPY.kindLabel}</span>
                <span className="cert__seal" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d={cert.issuer === "Anthropic" ? CLAUDE_MARK : SHIELD} />
                    </svg>
                </span>
            </span>
            <h3 className="cert__name">{cert.name}</h3>
            <span className="cert__foot">
                <span>
                    {cert.issuer} · {dateFormat.format(new Date(cert.issued))}
                </span>
                <span className="cert__verify">
                    {COPY.verifyLabel}
                    {cert.url.endsWith(".pdf") ? ` (${COPY.pdfLabel})` : null} {ARROW_SVG}
                    <span className="visually-hidden">{COPY.newTabLabel}</span>
                </span>
            </span>
        </a>
    );
}

/**
 * Education and certificates, shown as the objects they are: the degree on one
 * large card, and each certificate beside it in its own colors.
 */
export default function AboutCredentials() {
    const seen: Record<string, number> = {};
    const cards = CERTIFICATIONS.map((cert) => {
        const n = seen[cert.issuer] ?? 0;
        seen[cert.issuer] = n + 1;
        const tones = TONES[cert.issuer];
        return { cert, tone: tones[n % tones.length] };
    });
    return (
        <section className="credentials pt-120 pb-120 border-top-100" aria-labelledby="credentials-title">
            <div className="container">
                <div className="row g-4 align-items-end pb-40">
                    <div className="col-lg-6">
                        <Eyebrow>{COPY.eyebrow}</Eyebrow>
                        <h2 id="credentials-title" className="h3 mb-0">
                            {COPY.title}
                        </h2>
                    </div>
                    <div className="col-lg-5 ms-auto">
                        <p className="section-lead neutral-500 mb-0">{COPY.lead}</p>
                    </div>
                </div>

                <div className="cred-wall" data-reveal-group>
                    <article className="degree" data-reveal>
                        <a
                            className="org-link degree__seal-link"
                            href={EDUCATION.schoolUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${EDUCATION.school} ${COPY.siteLabel}`}
                        >
                            <img className="degree__seal" {...EDUCATION.logo} alt="" loading="lazy" decoding="async" />
                        </a>
                        <h3 className="degree__title">{EDUCATION.degree}</h3>
                        <p className="degree__school">{EDUCATION.school}</p>
                        <p className="degree__period">{EDUCATION.period}</p>

                        <div className="degree__group">
                            <h4 className="degree__label">{COPY.courseworkLabel}</h4>
                            <ul className="degree__tags">
                                {EDUCATION.coursework.map((c) => (
                                    <li key={c}>{c}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="degree__group">
                            <h4 className="degree__label">{COPY.languagesTitle}</h4>
                            <p className="degree__langs">{LANGUAGES.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}</p>
                        </div>
                    </article>

                    {cards.map(({ cert, tone }) => (
                        <div key={cert.name} className="cred-wall__cert" data-reveal>
                            <CertificateCard cert={cert} tone={tone} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
