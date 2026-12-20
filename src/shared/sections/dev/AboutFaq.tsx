import { Link } from "react-router-dom";
import { CTA } from "@/data/navigation";
import { ABOUT, FAQ } from "@/data/pages/about";
import Eyebrow from "./Eyebrow";

/**
 * The About page FAQ as a chat: the visitor's questions on the right, my reply
 * on the left once one is opened. Native <details> sharing a name, so only one
 * is open at a time and it all works without JavaScript. The questions also
 * feed the page's FAQPage structured data.
 */
export default function AboutFaq() {
    const { eyebrow, title, lead, more } = ABOUT.faq;
    return (
        <section className="faq-chat pt-120 pb-120 border-top-100" aria-labelledby="faq-title">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <div className="faq-chat__intro">
                            <Eyebrow>{eyebrow}</Eyebrow>
                            <h2 id="faq-title" className="h3 mb-20">
                                {title}
                            </h2>
                            <p className="section-lead neutral-500 mb-0">{lead}</p>
                        </div>
                    </div>

                    <div className="col-lg-7 ms-lg-auto">
                        <div className="faq-chat__thread" data-reveal-group>
                            {FAQ.map((item, i) => (
                                <details key={item.question} className="faq-chat__item" name="about-faq" open={i === 0} data-reveal>
                                    <summary>
                                        <h3>{item.question}</h3>
                                        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                                            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                        </svg>
                                    </summary>
                                    <div className="faq-chat__reply">
                                        <img src="/assets/imgs/me/avatar.webp" width={112} height={112} alt="" loading="lazy" decoding="async" />
                                        <p>{item.answer}</p>
                                    </div>
                                </details>
                            ))}
                            <p className="faq-chat__more" data-reveal>
                                {more} <Link to="/contact">{CTA.getInTouch}</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
