import {
    PiArrowUpRightDuotone,
    PiDiscordLogoDuotone,
    PiEnvelopeDuotone,
    PiGithubLogoDuotone,
    PiPaperPlaneTiltDuotone,
    PiTwitterLogoDuotone,
} from "react-icons/pi";
import Section from "../Section";
import "./Contact.scss";

const contacts = [
    {
        name: "discord",
        detail: "michioxd",
        url: "https://discord.com/users/536175851247501347",
        icon: PiDiscordLogoDuotone,
    },
    { name: "github", detail: "michioxd", url: "https://github.com/michioxd", icon: PiGithubLogoDuotone },
    { name: "twitter", detail: "@michioxd", url: "https://twitter.com/michioxd", icon: PiTwitterLogoDuotone },
    { name: "telegram", detail: "@michioxd", url: "https://t.me/michioxd", icon: PiPaperPlaneTiltDuotone },
];

const related = [
    { name: "guest book", detail: "leave a message for me", url: "https://michioxd.atabook.org/" },
    { name: "blog", detail: "not updated often", url: "https://blog.michioxd.ch" },
    { name: "services status", detail: "see which services are up", url: "https://status.michioxd.ch" },
];

export default function Contact({ id }: { id: string }) {
    return (
        <Section id={id}>
            <div className="contact-letter">
                <h2 id={`${id}-heading`} className="portfolio-section__title">
                    write to me
                </h2>
                <a className="contact-letter__address" href="mailto:neko@michioxd.ch">
                    <PiEnvelopeDuotone aria-hidden="true" />
                    <span>neko@michioxd.ch</span>
                </a>
                <p>email is best for work. for a quick hello, try one of these:</p>
                <ul className="contact-letter__socials" aria-label="social profiles">
                    {contacts.map(({ name, detail, url, icon: Icon }) => (
                        <li key={url}>
                            <a href={url}>
                                <Icon aria-hidden="true" />
                                <span>
                                    {name} <small>{detail}</small>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="contact-elsewhere">
                <h3>elsewhere</h3>
                <ul>
                    {related.map(({ name, detail, url }) => (
                        <li key={url}>
                            <a href={url}>
                                <strong>{name}</strong>
                                <span>{detail}</span>
                                <PiArrowUpRightDuotone aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    );
}
