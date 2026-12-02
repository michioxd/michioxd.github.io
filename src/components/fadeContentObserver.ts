import type { playFadeContent } from "./fadeContentMotion";

export function enableFadeContent() {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    // The initial viewport is rendered at full contrast, without fetching GSAP.
    window.addEventListener("scroll", () => {
        const elements = document.querySelectorAll<HTMLElement>("[data-fade-content]");
        if (elements.length === 0) return;

        let remaining = elements.length;
        let effects: Promise<{ playFadeContent: typeof playFadeContent }> | undefined;
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;

                observer.unobserve(entry.target);
                if (--remaining === 0) observer.disconnect();
                if (motion.matches) continue;

                effects ??= import("./fadeContentMotion");
                void effects.then(({ playFadeContent }) => {
                    playFadeContent(entry.target as HTMLElement, motion);
                }, () => {
                    // Keep the static content usable if the animation chunk cannot load.
                    observer.disconnect();
                });
            }
        }, { threshold: 0.01 });

        elements.forEach((element) => observer.observe(element));
    }, { once: true, passive: true });
}
