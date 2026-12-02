import { gsap } from "gsap";

const svgNamespace = "http://www.w3.org/2000/svg";
const levels = Array.from({ length: 33 }, (_, i) => 1 / (1 + Math.exp(-10.8 * (i / 32 - 0.5))));
let mistId = 0;

interface Mist {
    state: { progress: number };
    draw: () => void;
    remove: () => void;
}

// Mist mask adapted from the original React Bits FadeContent used by this page.
function createMist(target: HTMLElement, initialOpacity: number) {
    const { width, height } = target.getBoundingClientRect();
    const frequency = gsap.utils.clamp(0.004, 0.02, 4 / Math.sqrt(Math.max(width * height, 1)));
    const id = `fade-content-mist-${++mistId}`;
    const svg = document.createElementNS(svgNamespace, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    svg.innerHTML = `<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="3" seed="12" />
        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.43 0 0 0 -0.21" />
        <feComponentTransfer result="mask"><feFuncA type="table" /></feComponentTransfer>
        <feComposite in="SourceGraphic" in2="mask" operator="in" />
    </filter>`;
    document.body.append(svg);

    const curve = svg.querySelector("feFuncA")!;
    const state = { progress: 0 };
    const draw = () => {
        const front = state.progress * 1.7 - 0.35;
        curve.setAttribute(
            "tableValues",
            levels.map((level) => {
                const t = gsap.utils.clamp(0, 1, (level - front + 0.35) / 0.7);
                return (initialOpacity + (1 - initialOpacity) * (1 - t * t * (3 - 2 * t))).toFixed(3);
            }).join(" "),
        );
        target.style.filter = `url(#${id}) blur(${10 * (1 - state.progress)}px)`;
    };
    draw();
    return {
        state,
        draw,
        remove: () => {
            target.style.removeProperty("filter");
            svg.remove();
        },
    };
}

export function playFadeContent(element: HTMLElement, motion: MediaQueryList) {
    if (motion.matches || element.matches(":focus-within")) return;
    const { top, bottom } = element.getBoundingClientRect();
    if (bottom <= 0 || top >= window.innerHeight) return;

    const duration = Number(element.dataset.fadeDuration);
    const stagger = Number(element.dataset.fadeStagger);
    const initialOpacity = Number(element.dataset.fadeOpacity);
    const parts = stagger ? Array.from(element.children).filter((part) => part instanceof HTMLElement) : [element];
    const cleanup = new AbortController();
    const masks: Mist[] = [];
    const timeline = gsap.timeline({
        defaults: { duration, ease: "power2.out" },
        onComplete: () => {
            masks.forEach((mask) => mask.remove());
            cleanup.abort();
        },
    });

    parts.forEach((part, index) => {
        const position = index * stagger;
        if (element.dataset.fadeContent === "mist") {
            const mist = createMist(part, initialOpacity);
            masks.push(mist);
            timeline.to(mist.state, { progress: 1, onUpdate: mist.draw }, position);
        } else {
            timeline.fromTo(part, { opacity: initialOpacity }, { opacity: 1, clearProps: "opacity" }, position);
        }
    });

    const finish = () => {
        timeline.progress(1);
    };
    const options = { signal: cleanup.signal };
    element.addEventListener("focusin", finish, options);
    motion.addEventListener("change", finish, options);
}
