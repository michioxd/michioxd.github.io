import type { HTMLAttributes } from "react";

interface FadeContentProps extends HTMLAttributes<HTMLElement> {
    as?: "aside" | "div" | "header" | "li";
    duration?: number;
    stagger?: number;
    effect?: "fade" | "mist";
    initialOpacity?: number;
}

export default function FadeContent({
    as: Tag = "div",
    duration = 0.55,
    stagger = 0,
    effect = "fade",
    initialOpacity = 0,
    ...props
}: FadeContentProps) {
    return (
        <Tag
            {...props}
            data-fade-content={effect}
            data-fade-duration={duration}
            data-fade-stagger={stagger}
            data-fade-opacity={initialOpacity}
        />
    );
}
