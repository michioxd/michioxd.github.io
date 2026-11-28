import { useLayoutEffect, useRef } from "react";
import { PiArrowDownRightDuotone } from "react-icons/pi";
import heroImage from "../assets/test.png";
import "./Hero.scss";

const pinks = ["#db539b", "#e56ba9", "#ee8ebe", "#f095c3"];

function makeHeroGradient() {
    const spots = Array.from({ length: 15 }, (_, index) => {
        // Scatter one spot per region for coverage, then add three unconstrained spots.
        const x = index < 12 ? ((index % 4) + Math.random()) * 25 : Math.random() * 100;
        const y = index < 12 ? (Math.floor(index / 4) + Math.random()) * (100 / 3) : Math.random() * 100;
        const width = 12 + Math.random() * 13;
        const height = 17 + Math.random() * 17;
        const pink = pinks[Math.floor(Math.random() * pinks.length)];

        return `radial-gradient(ellipse ${width.toFixed(1)}% ${height.toFixed(1)}% at ${x.toFixed(1)}% ${y.toFixed(1)}%, ${pink}, transparent)`;
    });

    return `${spots.join(", ")}, #e77bb3`;
}

export default function Hero({ id, label }: { id: string; label: string }) {
    const baseRef = useRef<HTMLSpanElement>(null);
    const nextRef = useRef<HTMLSpanElement>(null);

    useLayoutEffect(() => {
        const base = baseRef.current;
        const next = nextRef.current;
        if (!base || !next) return;

        if (!base.style.background) base.style.background = makeHeroGradient();

        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const duration = 2 * Number(getComputedStyle(base).getPropertyValue("--hero-drift-ms"));
        const origin = "0px 0px";
        const step = "var(--hero-grid-step) var(--hero-grid-step)";
        const start = "calc(-1 * var(--hero-grid-step)) calc(-1 * var(--hero-grid-step))";
        let drift: Animation | undefined;
        let fade: Animation | undefined;
        const crossfade = () => {
            if (!next.style.background) next.style.background = makeHeroGradient();
            const timing = { duration, iterations: Infinity };
            // Reset the lower layer only at the midpoint, when the upper layer covers it.
            drift = base.animate(
                [
                    { translate: origin, offset: 0 },
                    { translate: step, offset: 0.5 },
                    { translate: start, offset: 0.5 },
                    { translate: origin, offset: 1 },
                ],
                timing,
            );
            fade = next.animate(
                [
                    { opacity: 0, translate: start },
                    { opacity: 1, translate: origin },
                    { opacity: 0, translate: step },
                ],
                timing,
            );
        };

        const stopMotion = () => {
            drift?.cancel();
            fade?.cancel();
            drift = undefined;
            fade = undefined;
        };
        const syncMotion = () => {
            stopMotion();
            if (!motion.matches) crossfade();
        };

        syncMotion();
        motion.addEventListener("change", syncMotion);
        return () => {
            motion.removeEventListener("change", syncMotion);
            stopMotion();
        };
    }, []);

    return (
        <section
            id={id}
            tabIndex={-1}
            aria-labelledby={`${id}-heading`}
            className="folder-section folder-section--hero f-wdvw mx-auto flex max-w-full flex-col"
        >
            <div className="hero-panel">
                <span className="hero-panel__backdrop" aria-hidden="true">
                    <span className="hero-panel__field">
                        <span ref={baseRef} className="hero-panel__gradient" />
                        <span ref={nextRef} className="hero-panel__gradient hero-panel__gradient--next" />
                    </span>
                </span>
                <div className="hero-panel__intro">
                    <p className="hero-panel__eyebrow">
                        <span aria-hidden="true">{">_<"}</span> {label}{" "}
                        <span className="text-xs">
                            &#xE05;^&#x3E;&#x2A4A;&#x3C;^&#xE05;
                            &#x2729;&#x208A;&#x2DA;.&#x22C6;&#x263E;&#x22C6;&#x207A;&#x208A;&#x2727;
                        </span>
                    </p>
                    <h1 id={`${id}-heading`} className="hero-panel__title">
                        it's <span>michioxd</span>.
                    </h1>
                    <p className="hero-panel__signature" aria-hidden="true">
                        {""}
                    </p>
                    <p className="hero-panel__tagline">
                        i make little things that might make someone's day a little easier.
                    </p>
                    <a className="hero-panel__link" href="#projects">
                        explore meeee <PiArrowDownRightDuotone aria-hidden="true" />
                    </a>
                </div>
                <div className="hero-panel__artwork-slot">
                    <img src={heroImage} alt="" className="hero-panel__artwork" />
                </div>
            </div>
        </section>
    );
}
