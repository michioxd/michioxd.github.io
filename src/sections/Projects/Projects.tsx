import { PiArrowUpRightDuotone, PiDownloadDuotone, PiGithubLogoDuotone } from "react-icons/pi";
import FadeContent from "../../components/FadeContent";
import Section from "../Section";
import { projects } from "./data";
import "./Projects.scss";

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
            <FadeContent effect="mist" duration={1.2} initialOpacity={0.12}>
                <header className="project-intro">
                    <h2 id={`${id}-heading`} className="portfolio-section__title">
                        my projects
                    </h2>
                    <p>{projects.length} projects, from music tools and game modes to browser extensions.</p>
                </header>
            </FadeContent>

            <ul className="project-gallery">
                {projects.map((project) => (
                    <li key={project.name} className="project-entry">
                        <FadeContent duration={0.55} stagger={0.04} initialOpacity={0.12}>
                            <a
                                className="project-preview"
                                href={project.image}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`open screenshot of ${project.name}`}
                            >
                                <img src={project.image} alt="" loading="lazy" decoding="async" />
                            </a>
                            <h3>{project.name}</h3>
                            <p className="project-entry__type">
                                {project.type}
                                {project.wip && <span>work in progress</span>}
                            </p>
                            <ProjectDetails project={project} />
                        </FadeContent>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
