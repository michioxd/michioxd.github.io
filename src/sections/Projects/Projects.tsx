import { PiArrowUpRightDuotone, PiDownloadDuotone, PiGithubLogoDuotone } from "react-icons/pi";
import FadeContent from "../../components/FadeContent";
import Section from "../Section";
import { projects } from "./data";

function ProjectLinks({ name, links }: Pick<(typeof projects)[number], "name" | "links">) {
    return (
        <ul className="project-links">
            {links.map(([label, url]) => {
                const Icon =
                    label === "github"
                        ? PiGithubLogoDuotone
                        : label === "download"
                          ? PiDownloadDuotone
                          : PiArrowUpRightDuotone;

                return (
                    <li key={url}>
                        <a
                            className="portfolio-link"
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${name}: ${label}`}
                        >
                            <Icon aria-hidden="true" /> {label}
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}

function ProjectDetails({ project }: { project: (typeof projects)[number] }) {
    return (
        <div className="project-details">
            {project.description && <p>{project.description}</p>}
            <p className="project-details__tech">{project.tech.join(", ")}</p>
            <ProjectLinks name={project.name} links={project.links} />
        </div>
    );
}

export default function Projects({ id }: { id: string }) {
    return (
        <Section id={id}>
            <FadeContent as="header" className="project-intro" effect="mist" duration={1.2} initialOpacity={0.12}>
                <h2 id={`${id}-heading`} className="portfolio-section__title">
                    my projects
                </h2>
                <p>{projects.length} projects, from music tools and game modes to browser extensions.</p>
            </FadeContent>

            <ul className="project-gallery">
                {projects.map((project) => {
                    const [small, large] = project.previews;
                    return (
                        <FadeContent
                            as="li"
                            key={project.name}
                            className="project-entry"
                            stagger={0.04}
                            initialOpacity={0.12}
                        >
                            <a
                                className="project-preview"
                                href={project.image}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`open screenshot of ${project.name}`}
                            >
                                <img
                                    src={small}
                                    srcSet={`${small} 480w, ${large} 960w`}
                                    sizes="(max-width: 639px) 86vw, 38vw"
                                    width={480}
                                    height={270}
                                    alt=""
                                    loading="lazy"
                                    decoding="async"
                                />
                            </a>
                            <h3>{project.name}</h3>
                            <p className="project-entry__type">
                                {project.type}
                                {project.wip && <span>work in progress</span>}
                            </p>
                            <ProjectDetails project={project} />
                        </FadeContent>
                    );
                })}
            </ul>
        </Section>
    );
}
