import { Link } from "react-router-dom";
import { SUMMARY } from "@/data/pages/site";

export default function Summary() {
    return (
        <section className="sec" id="summary">
            <p className="sum">
                {SUMMARY.map((part) =>
                    typeof part === "string" ? (
                        part
                    ) : (
                        <Link key={part.text} to={part.to}>
                            {part.text}
                        </Link>
                    ),
                )}
            </p>
        </section>
    );
}
