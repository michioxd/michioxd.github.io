import { useLayoutEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import type { FolderTab } from "./FolderFrame";
import "./FolderNav.scss";

type FolderNavProps = {
    items: readonly { id: string; label: string; icon?: IconType }[];
    onTabChange: (tab: FolderTab) => void;
};

export default function FolderNav({ items, onTabChange }: FolderNavProps) {
    const navRef = useRef<HTMLElement>(null);
    const [activeId, setActiveId] = useState(
        () => items.find(({ id }) => window.location.hash === `#${id}`)?.id ?? items[0]?.id,
    );

    useLayoutEffect(() => {
        const nav = navRef.current;
        const root = document.scrollingElement;
        if (!nav || !root) return;

        const sections = items.flatMap(({ id }) => {
            const section = document.getElementById(id);
            return section ? [section] : [];
        });
        let frame: number | undefined;

        const syncActive = () => {
            const headerBottom = nav.getBoundingClientRect().bottom;
            const atEnd = root.scrollTop > 0 && root.scrollTop + root.clientHeight >= root.scrollHeight - 1;
            const current = atEnd
                ? sections.at(-1)
                : sections.findLast((section) => section.getBoundingClientRect().top <= headerBottom + 1);
            setActiveId((current ?? sections[0])?.id);
        };
        const queueSync = () => {
            if (frame !== undefined) return;
            frame = requestAnimationFrame(() => {
                frame = undefined;
                syncActive();
            });
        };

        queueSync();
        window.addEventListener("scroll", queueSync, { passive: true });
        window.addEventListener("resize", queueSync);
        const observer = new ResizeObserver(queueSync);
        observer.observe(nav);
        sections.forEach((section) => observer.observe(section));

        return () => {
            if (frame !== undefined) cancelAnimationFrame(frame);
            window.removeEventListener("scroll", queueSync);
            window.removeEventListener("resize", queueSync);
            observer.disconnect();
        };
    }, [items]);

    useLayoutEffect(() => {
        const nav = navRef.current;
        const active = nav?.querySelector<HTMLElement>('[aria-current="location"]');
        if (!nav || !active) return;

        let previous: FolderTab | undefined;
        const measure = () => {
            const rect = active.getBoundingClientRect();
            const scale = Number(getComputedStyle(document.body).getPropertyValue("zoom")) || 1;
            const tab = {
                left: rect.left / scale,
                width: rect.width / scale,
                top: rect.top / scale,
                height: rect.height / scale,
                viewportWidth: document.documentElement.clientWidth,
            };
            if (
                previous?.left === tab.left &&
                previous.width === tab.width &&
                previous.top === tab.top &&
                previous.height === tab.height &&
                previous.viewportWidth === tab.viewportWidth
            ) {
                return;
            }

            previous = tab;
            onTabChange(tab);
        };

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(nav);
        for (const link of nav.children) observer.observe(link);
        window.addEventListener("resize", measure);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [activeId, items, onTabChange]);

    return (
        <nav ref={navRef} className="folder-nav" aria-label="sections">
            <span className="folder-nav__brand">michio da neko</span>
            {items.map(({ id, label, icon: Icon }) => (
                <a
                    key={id}
                    href={`#${id}`}
                    aria-current={activeId === id ? "location" : undefined}
                    onClick={(event) => {
                        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                            return;
                        }

                        event.preventDefault();
                        const section = document.getElementById(id);
                        section?.focus({ preventScroll: true });
                        section?.scrollIntoView();
                    }}
                >
                    {Icon && <Icon className="folder-nav__icon" aria-hidden="true" />}
                    {label}
                </a>
            ))}
        </nav>
    );
}
