import { SOCIALS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { CopyIcon } from "@/shared/elements/icons";
import { SocialLink } from "@/shared/elements/SocialLinks";
import { useCopyEmail } from "@/shared/hooks/useBriefly";

/** The footer of the portfolio, the notes, and the case studies: the email and
 *  four links, nothing else. */
export default function SmallFooter() {
    const [email, copy] = useCopyEmail();
    return (
        <footer className="mf">
            <div className="mf-in">
                <button type="button" className="mf-m" onClick={copy} aria-label={`Copy ${PROFILE.email}`}>
                    <span aria-live="polite">{email}</span>
                    <CopyIcon />
                </button>
                <nav aria-label="Elsewhere">
                    {SOCIALS.map((s) => (
                        <SocialLink key={s.label} {...s} />
                    ))}
                </nav>
            </div>
        </footer>
    );
}
