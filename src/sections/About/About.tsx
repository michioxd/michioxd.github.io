import { PiDownloadDuotone } from "react-icons/pi";
import profileImage from "../../assets/images/profile.webp";
import FadeContent from "../../components/FadeContent";
import Section from "../Section";
import { skills } from "./data";

const fingerprint = "0AE35740A8756C89AF01BA543D6E98A548407572";
const formattedFingerprint = fingerprint.match(/.{4}/g)?.join(" ");

export default function About({ id }: { id: string }) {
    return (
        <Section id={id}>
            <div className="about-profile">
                <FadeContent className="about-profile__story" effect="mist" duration={1.2} initialOpacity={0.12}>
                    <h2 id={`${id}-heading`} className="portfolio-section__title">
                        a little about me
                    </h2>
                    <p className="about-profile__greeting">
                        hello! <span lang="vi">xin chào!</span> <span lang="ja">こんにちは!</span>
                    </p>
                    <p>
                        i'm{" "}
                        <a className="portfolio-link" href="https://github.com/michioxd">
                            michioxd
                        </a>
                        , from vietnam. i love kawaii things, especially nekomimi and hoshino from blue archive. i'm
                        into programming and rhythm games, and i'm always trying to get a little better at what i do.
                    </p>
                    <p>
                        i like making cool little things that might help someone. also trying to become a princess after
                        gta 6, heh...
                    </p>
                </FadeContent>
                <FadeContent
                    as="aside"
                    className="about-profile__margin"
                    aria-label="profile notes"
                    effect="mist"
                    duration={1.2}
                    initialOpacity={0.12}
                >
                    <img
                        src={profileImage}
                        alt=""
                        width={384}
                        height={384}
                        loading="lazy"
                        decoding="async"
                    />
                </FadeContent>
            </div>

            <FadeContent className="about-workbench" duration={0.65} stagger={0.08}>
                <header>
                    <h3>on my workbench</h3>
                    <p>still figuring these out :3</p>
                </header>
                <ul>
                    {skills.map(({ name, icon, description }) => (
                        <li key={name}>
                            <span className="about-workbench__icon">
                                <img src={icon} alt="" width="20" height="20" loading="lazy" />
                            </span>
                            <div>
                                <strong>{name}</strong>
                                <p>{description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </FadeContent>

            <FadeContent className="about-gpg" duration={0.65}>
                <div>
                    <h3>gpg key</h3>
                    <p>
                        use my public key to verify signed emails, releases, and commits. find it on{" "}
                        <a className="portfolio-link" href="https://keys.openpgp.org/search?q=neko%40michioxd.ch">
                            keys.openpgp.org
                        </a>
                        .
                    </p>
                </div>
                <div>
                    <p>key fingerprint (sha-1)</p>
                    <code>{formattedFingerprint}</code>
                    <a
                        className="portfolio-link"
                        href={`https://keys.openpgp.org/vks/v1/by-fingerprint/${fingerprint}`}
                    >
                        <PiDownloadDuotone aria-hidden="true" /> download public key
                    </a>
                </div>
            </FadeContent>
        </Section>
    );
}
