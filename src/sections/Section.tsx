import type { ReactNode } from "react";

export default function Section({ id, children }: { id: string; children: ReactNode }) {
    return (
        <section id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className="folder-section portfolio-section">
            <div className="portfolio-section__inner">{children}</div>
        </section>
    );
}
