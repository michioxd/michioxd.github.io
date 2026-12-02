import { PiArrowDownRightDuotone } from "react-icons/pi";
import heroMobile from "../assets/images/hero-320.avif?inline";
import heroLarge from "../assets/images/hero-960.avif";

const exploreLabel = "explore meeee";

export default function Hero({ id, label }: { id: string; label: string }) {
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
                        <span className="hero-panel__gradient" />
                    </span>
                </span>
                <div className="hero-panel__intro">
                    <p className="hero-panel__eyebrow">
                        <span aria-hidden="true">{">_<"}</span> {label}{" "}
                        <span>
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
                    <a className="hero-panel__link" href="#projects" data-scroll-without-history>
                        <span className="hero-panel__link-label">
                            <span>{exploreLabel}</span>
                            <span className="hero-panel__link-pixel" aria-hidden="true">
                                {exploreLabel}
                            </span>
                        </span>
                        <PiArrowDownRightDuotone aria-hidden="true" />
                    </a>
                </div>
                <div className="hero-panel__artwork-slot">
                    <link rel="preload" as="image" href={heroLarge} media="(min-width: 640px)" fetchPriority="high" />
                    <picture>
                        <source media="(max-width: 639px)" srcSet={heroMobile} />
                        <img
                            src={heroLarge}
                            width={1470}
                            height={1456}
                            fetchPriority="high"
                            alt=""
                            className="hero-panel__artwork"
                        />
                    </picture>
                </div>
                <p className="hero-panel__scroll-hint">
                    <span className="hero-panel__scroll-hint-content">
                        <span className="hero-panel__scroll-mouse" aria-hidden="true" />
                        scroll down to explore
                    </span>
                </p>
            </div>
        </section>
    );
}
