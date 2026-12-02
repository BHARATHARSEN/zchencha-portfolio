import { ThemeImage } from "@/data/theme-image";
import { imageAlt, site } from "@/data/site";
export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="orange-rule" /> Creator · Reels ·{" "}
            <span className="kicker-format">{site.heroKicker[0]}</span>
          </p>
          <h1 className="hero-title">
            <span className="title-mask">
              <span className="hero-title-line">{site.name}</span>
            </span>
            <span className="title-mask">
              <span className="hero-title-line ghost">
                {site.heroLine}
                <span className="orange-dot">.</span>
              </span>
            </span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-note">
              Instagram Reels
              <br />
              &amp; YouTube vlogs
            </p>
            <a className="hero-cta" href="#videos">
              Watch reels <span aria-hidden="true">↓</span>
            </a>
            <a className="hero-cta" href="#projects">
              View work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <figure className="hero-visual">
          <div className="hero-image">
            <ThemeImage
              slot="hero"
              src={site.images.hero}
              alt={imageAlt(site.images.hero)}
              fill
              priority
              sizes="(max-width: 700px) 90vw, (min-width: 1024px) 100vw, 48vw"
            />
          </div>
        </figure>
        <span className="hero-scroll-line" aria-hidden="true" />
      </div>
    </section>
  );
}
