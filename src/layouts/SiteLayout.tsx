import { Outlet } from "react-router-dom";
import ContactDock from "@/shared/elements/ContactDock";
import SmallFooter from "@/shared/footer/SmallFooter";
import TruckFooter from "@/shared/footer/TruckFooter";
import SiteNav from "@/shared/header/SiteNav";

type Props = {
    /** The painted truck belongs to the home page and the 404. The work and the
     *  notes get a quiet footer; the contact page carries its links itself. */
    footer?: "truck" | "small";
    /** A grey ground for white sheets to stand on. */
    ground?: boolean;
    /** Said by the pill on an address that is no page. */
    label?: string;
};

export default function SiteLayout({ footer, ground = false, label }: Props) {
    return (
        <div className={ground ? "ground" : undefined}>
            <SiteNav label={label} />
            <main id="main-content" tabIndex={-1}>
                <Outlet />
            </main>
            {/* The contact page is the one without a footer, and the button would lead back to it. */}
            {footer ? <ContactDock /> : null}
            {footer === "truck" ? <TruckFooter /> : null}
            {footer === "small" ? <SmallFooter /> : null}
        </div>
    );
}
