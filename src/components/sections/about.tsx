import { ThemeImage } from "@/data/theme-image";
import { imageAlt, site, socials } from "@/data/site";
import { Arrow } from "../ui/arrow";

export function About() {
  return (
    <section className="about section-wipe" id="about">
      <div className="wrap about-layout">
        <div className="section-count">
          <span>01</span> About
        </div>
        <div className="about-copy">
          <h2>
            {site.sections.about.lead}
            <br />
            <span className="ghost">{site.sections.about.title}</span>
          </h2>
          <p className="body-copy">{site.bio}</p>

          <a
            className="underline-link"
            href={socials[0].href}
            aria-label="Instagram, @godsecain, opens in a new tab"
            target="_blank"
            rel="noopener noreferrer"
          >
            {socials[0].label} {socials[0].handle} <Arrow diagonal />
          </a>
          <div
            className="sample-stats"
            role="group"
            aria-label="Illustrative sample figures"
          >
            {site.stats.map((stat) => (
              <div key={stat.label}>
                <strong>
                  <span className="stat-value" data-value={stat.value}>
                    {stat.value}
                  </span>
                  {stat.suffix}
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <figure className="about-photo">
          <ThemeImage
            slot="about"
            src={site.images.about}
            alt={imageAlt(site.images.about)}
            fill
            sizes="(max-width: 700px) 85vw, 27vw"
          />
        </figure>
      </div>
    </section>
  );
}
