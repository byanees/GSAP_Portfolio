import { useState } from "react";
import { Choice, Say } from "./parts";

const Arrow = () => (
    <svg className="wm-ar" viewBox="0 0 40 20" aria-hidden="true">
        <path d="M2 10h34M28 3l8 7-8 7" fill="none" stroke="#0f0f0f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const Place = ({ name, image, note, look = "" }: { name: string; image: string; note: string; look?: string }) => (
    <div className={`wm-env ${look}`}>
        <p>{name}</p>
        <code>{image}</code>
        <span>{note}</span>
    </div>
);

/** Promote the tested image, or rebuild it and ship something nobody tested. */
export default function ImagePromotion() {
    const [rebuilt, setRebuilt] = useState(0);
    const tested = "sha 4d2e";
    return (
        <>
            <div className="wm-envs">
                <Place name="Build" image={tested} note="Docker image" />
                <Arrow />
                <Place name="PreProd" image={tested} note="UAT signed off" />
                <Arrow />
                <Place
                    name="Production"
                    image={rebuilt ? "sha 7c20" : tested}
                    note={rebuilt ? "A new build" : "The tested image"}
                    look={rebuilt ? "bad" : "live"}
                />
            </div>
            {rebuilt ? (
                <Say strong="Two images.">Production runs something UAT never saw.</Say>
            ) : (
                <Say strong="Same image.">Production runs exactly what UAT signed off.</Say>
            )}
            <Choice aria-label="How to release" options={["Promote it", "Rebuild it"]} picked={rebuilt} onPick={setRebuilt} />
        </>
    );
}
