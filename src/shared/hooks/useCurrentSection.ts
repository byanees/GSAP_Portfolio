import { useEffect, useState } from "react";

/** The id of the section on screen, for a list of links beside them. `ids` must
 *  keep its identity between renders. */
export function useCurrentSection(ids: string[], rootMargin: string) {
    const [current, setCurrent] = useState(ids[0]);
    useEffect(() => {
        setCurrent(ids[0]);
        const watch = new IntersectionObserver(
            (entries) => {
                const seen = entries.filter((e) => e.isIntersecting).pop();
                if (seen) setCurrent(seen.target.id);
            },
            { rootMargin },
        );
        for (const id of ids) {
            const section = document.getElementById(id);
            if (section) watch.observe(section);
        }
        return () => watch.disconnect();
    }, [ids, rootMargin]);
    return current;
}
