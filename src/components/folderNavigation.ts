type Tab = { left: number; width: number; top: number; height: number };

function tabPath({ left, width, top, height }: Tab, fillet: number) {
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

export function enableFolderNavigation() {
    const nav = document.querySelector<HTMLElement>(".folder-nav")!;
    const cutout = document.querySelector<SVGPathElement>("#folder-frame-mask path")!;
    const root = document.documentElement;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const tabs = Array.from(nav.querySelectorAll("a"), (link) => ({
        link,
        section: document.getElementById(link.hash.slice(1))!,
    }));
    const hero = tabs[0].section;
    const heroIntro = hero.querySelector<HTMLElement>(".hero-panel__intro")!;
    const scrollHint = hero.querySelector<HTMLElement>(".hero-panel__scroll-hint")!;
    let active = tabs[0];
    let painted: Tab | undefined;
    let target: Tab | undefined;
    let viewport = 0;
    let frame = 0;
    let animation = 0;

    function sync() {
        frame = 0;
        const headerBottom = nav.getBoundingClientRect().bottom;
        const atTop = root.scrollTop <= 1;
        const viewportHeight = root.clientHeight;
        let showHint = false;
        if (atTop) {
            const heroBottom = hero.getBoundingClientRect().bottom;
            showHint =
                Math.abs(heroBottom - viewportHeight) <= 1 &&
                heroIntro.getBoundingClientRect().bottom + 8 <= scrollHint.getBoundingClientRect().top;
        }
        if (scrollHint.hasAttribute("data-visible") !== showHint) scrollHint.toggleAttribute("data-visible", showHint);
        const atEnd = root.scrollTop > 0 && root.scrollTop + root.clientHeight >= root.scrollHeight - 1;
        const current = atEnd
            ? tabs.at(-1)
            : tabs.findLast(({ section }) => section.getBoundingClientRect().top <= headerBottom + 1);
        const next = current ?? tabs[0];
        const { left, top, width, height } = next.link.getBoundingClientRect();
        const scale = Number(getComputedStyle(document.body).zoom) || 1;
        const fillet = parseFloat(getComputedStyle(cutout).getPropertyValue("--folder-tab-fillet"));
        const viewportWidth = root.clientWidth;
        const bounds = { left: left / scale, top: top / scale, width: width / scale, height: height / scale };

        if (active !== next) {
            active.link.removeAttribute("aria-current");
            next.link.setAttribute("aria-current", "location");
            active = next;
        }
        if (
            target &&
            viewport === viewportWidth &&
            target.left === bounds.left &&
            target.top === bounds.top &&
            target.width === bounds.width &&
            target.height === bounds.height
        ) {
            return;
        }
        target = bounds;

        cancelAnimationFrame(animation);
        const from = painted;
        const paint = (tab: Tab) => {
            cutout.setAttribute("d", tabPath(tab, fillet));
            painted = tab;
        };
        if (!from || viewport !== viewportWidth || reducedMotion.matches) {
            viewport = viewportWidth;
            paint(bounds);
            return;
        }

        const start = performance.now();
        const animate = (now: number) => {
            const progress = Math.min((now - start) / 380, 1);
            if (progress === 1 || reducedMotion.matches) {
                paint(bounds);
                return;
            }
            const eased = 1 - (1 - progress) ** 3;
            paint({
                left: from.left + (bounds.left - from.left) * eased,
                top: from.top + (bounds.top - from.top) * eased,
                width: from.width + (bounds.width - from.width) * eased,
                height: from.height + (bounds.height - from.height) * eased,
            });
            animation = requestAnimationFrame(animate);
        };
        animation = requestAnimationFrame(animate);
    }

    const schedule = () => {
        if (!frame) frame = requestAnimationFrame(sync);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(nav);
    observer.observe(heroIntro);
    for (const { link, section } of tabs) {
        observer.observe(link);
        observer.observe(section);
    }

    // In Vite dev the fragment target is inserted after the document loads.
    if (import.meta.env.DEV) {
        tabs.find(({ link }) => link.hash === location.hash)?.section.scrollIntoView({ behavior: "instant" });
    }
    schedule();
}
