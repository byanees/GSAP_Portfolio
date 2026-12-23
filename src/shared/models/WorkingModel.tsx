import type { ComponentType } from "react";
import type { ModelName } from "@/data/caseStudies";
import AgentModes from "./AgentModes";
import BusSeats from "./BusSeats";
import CertificateSteps from "./CertificateSteps";
import DashboardCache from "./DashboardCache";
import ImagePromotion from "./ImagePromotion";
import QrPayload from "./QrPayload";
import RedisConnections from "./RedisConnections";
import RequestToPay from "./RequestToPay";
import SchedulerRun from "./SchedulerRun";

/** "k" is the black panel, "l" the light one, "t" the teal one. */
const MODELS: Record<ModelName, { Model: ComponentType; panel: "k" | "l" | "t"; label: string }> = {
    agentic: { Model: AgentModes, panel: "k", label: "Working model: the work item picks the agent mode" },
    rtp: { Model: RequestToPay, panel: "l", label: "Working model: one request, two ways to pay" },
    scheduler: { Model: SchedulerRun, panel: "k", label: "Working model: 800,000 notifications sent in chunks" },
    promote: { Model: ImagePromotion, panel: "t", label: "Working model: releasing an image to production" },
    bus: { Model: BusSeats, panel: "l", label: "Working model: picking a bus seat" },
    certificate: { Model: CertificateSteps, panel: "k", label: "Working model: the approval steps of a certificate" },
    dashboards: { Model: DashboardCache, panel: "l", label: "Working model: nine dashboards, one API and a cache" },
    redis: { Model: RedisConnections, panel: "l", label: "Working model: connections to Redis under traffic" },
    tlv: { Model: QrPayload, panel: "k", label: "Working model: an EMV QR payload you can edit" },
};

/** A small working model of a real system. Every rule in it comes from the case
 *  study or note it opens. */
export default function WorkingModel({ name }: { name: ModelName }) {
    const { Model, panel, label } = MODELS[name];
    return (
        <div className={panel === "k" ? "wm k dark" : `wm ${panel}`} data-wm={name} role="group" aria-label={label}>
            <Model />
        </div>
    );
}
