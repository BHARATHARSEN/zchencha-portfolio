import { projects, site } from '@/data/site';

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

export function Portfolio() {
  return (
    <main>
      <header className="topbar wrap">
        <a className="wordmark" href="#home" aria-label="zchencha home">zc<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#content">Content</a><a href="#projects">Projects</a>
        </nav>
        <a className="nav-contact" href="#contact">Let’s talk <Arrow diagonal /></a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Creator · builder · always curious</p>
          <h1>Make room<br />for <span>what’s next.</span></h1>
          <p className="hero-intro">I’m zchencha — making things, sharing what I learn, and figuring out the next move along the way.</p>
          <div className="hero-actions"><a className="button button-dark" href="#content">Explore my work <Arrow /></a><a className="text-link" href="#about">A little about me <Arrow /></a></div>
        </div>
        <div className="hero-art" aria-label="Abstract portrait placeholder">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-sun" /><div className="art-figure"><span className="figure-head" /><span className="figure-body" /></div>
          <div className="art-caption"><span>IN PROGRESS</span><span>NYC · EVERYWHERE</span></div>
          <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✳</span>
        </div>
        <div className="hero-index"><span>01 / 05</span><span>Scroll to explore ↓</span></div>
      </section>

      <section className="about section-pad" id="about">
        <div className="wrap about-grid">
          <div className="section-label"><span>01</span> About</div>
          <div className="about-main"><p className="kicker">A person, not a personal brand.</p><h2>Curiosity is a pretty good <em>compass.</em></h2><p className="body-large">I’m interested in the moments when an idea turns into something real — a conversation, a project, a new direction. This is where I collect a few of mine.</p><a className="text-link" href={site.instagram} target="_blank" rel="noreferrer">Follow along on Instagram <Arrow diagonal /></a></div>
          <div className="about-note"><span className="note-mark">✳</span><p>Currently learning to stay curious, share the process, and keep the plan flexible.</p><span className="note-signature">— z</span></div>
        </div>
      </section>

      <section className="content section-pad" id="content">
        <div className="wrap">
          <div className="section-heading"><div><div className="section-label"><span>02</span> Out in the world</div><h2>Things worth a <em>watch.</em></h2></div><p>Ideas, experiments, and small moments from wherever I am right now.</p></div>
          <div className="channel-grid">
            <a className="channel-card youtube-card" href={site.youtube} target="_blank" rel="noreferrer"><div className="channel-visual youtube-visual"><span className="play-button">▶</span><span className="visual-type">VIDEO / YOUTUBE</span><span className="visual-words">WHAT’S<br />YOUR PLAN<span>?</span></span><span className="visual-counter">01 — 24</span></div><div className="channel-meta"><div><span className="kicker">Long form · YouTube</span><h3>Conversations with a little more room.</h3></div><span className="round-arrow"><Arrow diagonal /></span></div></a>
            <a className="channel-card instagram-card" href={site.instagram} target="_blank" rel="noreferrer"><div className="channel-visual instagram-visual"><div className="insta-frame"><span>FIELD NOTES</span><b>good things<br />take a little<br /><i>figuring out.</i></b><small>GODSECAIN · 2026</small></div><span className="visual-type">MOMENTS / INSTAGRAM</span><span className="insta-stamp">zc<br />✳</span></div><div className="channel-meta"><div><span className="kicker">Short form · Instagram</span><h3>Little snapshots of the in-between.</h3></div><span className="round-arrow"><Arrow diagonal /></span></div></a>
          </div>
          <div className="all-social"><span>More where that came from</span><a href={site.youtube} target="_blank" rel="noreferrer">YouTube <Arrow diagonal /></a><a href={site.instagram} target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a></div>
        </div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="wrap"><div className="section-heading"><div><div className="section-label"><span>03</span> On the workbench</div><h2>Ideas becoming <em>things.</em></h2></div><p>A couple of directions I’m exploring. More soon.</p></div>
          <div className="project-list">{projects.map((project) => <article className={`project-row ${project.tone}`} key={project.number}><span className="project-number">{project.number}</span><div className="project-copy"><span className="kicker">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p></div><span className="project-status"><i />{project.status}</span><span className="project-arrow"><Arrow diagonal /></span></article>)}</div>
        </div>
      </section>

      <section className="contact section-pad" id="contact"><div className="wrap contact-inner"><div className="section-label"><span>04</span> Say hello</div><div className="contact-copy"><h2>Have a good<br />one in <em>mind?</em></h2><p>For collaborations, kind notes, or just to compare plans — my inbox is open.</p><a className="button button-light" href="mailto:hello@zchencha.com">hello@zchencha.com <Arrow diagonal /></a></div><div className="contact-side"><span className="contact-star">✳</span><p>Good things start<br />with a conversation.</p><span>zchencha.com · 2026</span></div></div></section>

      <footer className="footer wrap"><a className="wordmark" href="#home">zc<span>.</span></a><span>Made with intention, in progress always.</span><div><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={site.youtube} target="_blank" rel="noreferrer">YouTube</a><a href="#home">Back to top ↑</a></div></footer>
    </main>
  );
}
