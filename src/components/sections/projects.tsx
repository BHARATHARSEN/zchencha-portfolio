import Image from "next/image";
import { Arrow } from "../ui/arrow";
import { imageAlt, projects, site } from "@/data/site";
import { TransitionLink } from "../motion/transition-link";

export function Projects() {
  return (
    <section className="projects section-wipe" id="projects">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="section-count">
              <span>03</span> Selected work
            </div>
            <h2 data-reveal>
              {site.sections.projects.lead}
              <br />
              <span className="ghost">{site.sections.projects.title}</span>
            </h2>
          </div>
          <p>{site.sections.projects.description}</p>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <TransitionLink
              className="project-row"
              key={project.slug}
              href={project.href}
            >
              <span className="project-number">0{index + 1}</span>
              <span className="project-name">{project.name}</span>
              <span className="project-description">{project.description}</span>
              <span className="project-arrow">
                <Arrow diagonal />
              </span>
              <Image
                className="project-preview"
                src={project.image}
                alt={imageAlt(project.image)}
                width={320}
                height={220}
                sizes="(max-width: 1023px) 90vw, 210px"
              />
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
