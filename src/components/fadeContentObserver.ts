import type { playFadeContent } from "./fadeContentMotion";

export function enableFadeContent() {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const pending = new Set(
        Array.from(document.querySelectorAll<HTMLElement>("[data-fade-content]")).filter(
            (element) => element.getBoundingClientRect().top >= window.innerHeight && !element.matches(":focus-within"),
        ),
    );
    if (!pending.size) return;

    const listeners = new AbortController();
    let effects: Promise<{ playFadeContent: typeof playFadeContent }> | undefined;

    const reveal = (element: HTMLElement) => {
        if (!pending.delete(element)) return;
        observer.unobserve(element);
        element.removeAttribute("data-fade-pending");
        if (!pending.size) listeners.abort();
    };
    const revealAll = () => pending.forEach(reveal);

    const observer = new IntersectionObserver(
        (entries) => {
            for (const { intersectionRatio, target } of entries) {
                if (intersectionRatio < 0.01 || !(target instanceof HTMLElement) || !pending.has(target)) continue;
                observer.unobserve(target);

                effects ??= import("./fadeContentMotion");
                const timeout = window.setTimeout(() => reveal(target), 400);
                void effects.then(
                    ({ playFadeContent }) => {
                        window.clearTimeout(timeout);
                        if (!pending.has(target)) return;
                        try {
                            playFadeContent(target, motion);
                        } finally {
                            reveal(target);
                        }
                    },
                    () => {
                        window.clearTimeout(timeout);
                        revealAll();
                    },
                );
            }
        },
        { threshold: 0.01 },
    );

    const options = { signal: listeners.signal };
    document.addEventListener(
        "focusin",
        (event) => {
            if (!(event.target instanceof Element)) return;
            const element = event.target.closest<HTMLElement>("[data-fade-pending]");
            if (element) reveal(element);
        },
        options,
    );
    motion.addEventListener("change", revealAll, { ...options, once: true });

    for (const element of pending) {
        element.setAttribute("data-fade-pending", "");
        observer.observe(element);
    }
}
