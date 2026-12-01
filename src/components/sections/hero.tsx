import Image from "next/image";
import { site } from "@/data/site";
export function Hero({ localTime }: { localTime: string }) {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="orange-rule" /> Creator · Reels · Vlogs
          </p>
          <h1 className="hero-title">
            <span className="title-mask">
              <span className="hero-title-line">zchencha</span>
            </span>
            <span className="title-mask">
              <span className="hero-title-line ghost">
                in motion<span className="orange-dot">.</span>
              </span>
            </span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-note">
              Instagram Reels
              <br />
              &amp; YouTube vlogs
            </p>
            <a
              className="round-cta magnetic"
              data-magnetic
              href="#videos"
              aria-label="Explore reels and vlogs"
            >
              ↓
            </a>
            <a className="hero-cta" href="#about">
              Scroll to explore <span>↓</span>
            </a>
          </div>
        </div>
        <figure className="hero-visual">
          <div className="hero-image">
            <Image
              src={site.images.hero}
              alt="Studio portrait in a navy blazer"
              fill
              priority
              sizes="(max-width: 700px) 88vw, 48vw"
            />
          </div>
          <figcaption>
            <span>Creator portfolio</span>
            <span>New York · {localTime || "Local time"}</span>
          </figcaption>
        </figure>
        <div className="hero-index">
          <span>zchencha.com</span>
          <span>Stories in motion</span>
        </div>
      </div>
    </section>
  );
}
