import { useId, useLayoutEffect, useRef } from "react";
import "./FolderFrame.scss";

export type FolderTab = {
    left: number;
    width: number;
    top: number;
    height: number;
    viewportWidth: number;
};

const MORPH_DURATION = 380;

function tabPath({ left, width, top, height }: FolderTab, fillet: number) {
    const right = left + width;
    const bottom = top + height;
    const r = Math.min(fillet, width / 2, height / 2);

    return `M ${left - r} ${bottom}
        Q ${left} ${bottom} ${left} ${bottom - r}
        V ${top + r} Q ${left} ${top} ${left + r} ${top}
        H ${right - r} Q ${right} ${top} ${right} ${top + r}
        V ${bottom - r} Q ${right} ${bottom} ${right + r} ${bottom}
        V ${bottom + 1} H ${left - r} Z`;
}

export default function FolderFrame({ tab }: { tab: FolderTab | null }) {
    const maskId = useId();
    const pathRef = useRef<SVGPathElement>(null);
    const paintedTab = useRef<FolderTab | null>(null);

    useLayoutEffect(() => {
        const path = pathRef.current;
        if (!tab || !path) return;

        const from = paintedTab.current;
        const fillet = parseFloat(getComputedStyle(path).getPropertyValue("--folder-tab-fillet"));
        const paint = (next: FolderTab) => {
            path.setAttribute("d", tabPath(next, fillet));
            paintedTab.current = next;
        };

        if (
            !from ||
            from.viewportWidth !== tab.viewportWidth ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            paint(tab);
            return;
        }

        const start = performance.now();
        let frame: number;
        const animate = (now: number) => {
            const progress = Math.min((now - start) / MORPH_DURATION, 1);
            if (progress === 1) {
                paint(tab);
                return;
            }

            const eased = 1 - (1 - progress) ** 3;
            paint({
                left: from.left + (tab.left - from.left) * eased,
                width: from.width + (tab.width - from.width) * eased,
                top: from.top + (tab.top - from.top) * eased,
                height: from.height + (tab.height - from.height) * eased,
                viewportWidth: tab.viewportWidth,
            });
            frame = requestAnimationFrame(animate);
        };

        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, [tab]);

    return (
        <svg className="folder-frame" aria-hidden="true" focusable="false">
            <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                    <rect width="100%" height="100%" fill="white" />
                    <rect className="folder-frame__opening" rx="28" fill="black" />
                    <path ref={pathRef} fill="black" />
                </mask>
            </defs>
            <rect className="folder-frame__tab-backing" width="100%" />
            <rect className="folder-frame__rim" width="100%" height="100%" mask={`url(#${maskId})`} />
        </svg>
    );
}
