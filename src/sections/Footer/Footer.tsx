import { PiArrowUpDuotone } from "react-icons/pi";
import MainIcon from "../../components/MainIcon";

const archived = [
    ["v5", "https://lv5.michioxd.ch"],
    ["v4", "https://lv4.michioxd.ch"],
    ["v3", "https://lv3.michioxd.ch"],
    ["v2", "https://lv2.michioxd.ch"],
    ["v1", "https://lv1.michioxd.ch"],
    ["v0", "https://lv0.michioxd.ch"],
    ["jun 2022 snapshot", "https://web.archive.org/web/20220629123349/https://michiois.live/"],
    ["dec 2021 snapshot (partial)", "https://web.archive.org/web/20211213104113/https://michiois.live/"],
    ["jul 2021 snapshot (partial)", "https://web.archive.org/web/20210729055242/https://michiois.live/"],
];

export default function Footer() {
    return (
        <footer className="landing-footer">
            <div className="landing-footer__inner">
                <div className="landing-footer__closing">
                    <div className="flex flex-row gap-3 items-center">
                        <MainIcon className="landing-footer__logo" aria-hidden="true" fontSize={40} />
                        <p>
                            &copy; 2026 michioxd. built with{" "}
                            <a href="https://vite.dev/guide/#scaffolding-your-first-vite-project">react + vite</a>.
                        </p>
                    </div>
                    <a className="landing-footer__top" href="#hello" data-scroll-without-history>
                        <PiArrowUpDuotone aria-hidden="true" /> back to top
                    </a>
                </div>
                <div className="landing-footer__colophon">
                    <p>
                        <span>
                            Available under{" "}
                            <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>
                        </span>
                        <a href="https://github.com/michioxd/michioxd.github.io">
                            Source code on GitHub (not done yet)
                        </a>
                    </p>
                    <details className="portfolio-disclosure">
                        <summary>past versions</summary>
                        <ul>
                            {archived.map(([title, url]) => (
                                <li key={url}>
                                    <a href={url}>{title}</a>
                                </li>
                            ))}
                        </ul>
                    </details>
                </div>
            </div>
        </footer>
    );
}
