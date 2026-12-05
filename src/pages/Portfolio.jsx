import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const github = 'https://github.com/SathvikBhaskar';
const linkedin = 'https://www.linkedin.com/in/sathvik-bhaskar/';
const mail = 'mailto:vodurisathvik@gmail.com';

function Link({ href, children, primary = false, icon: Icon = ArrowUpRight }) {
  return (
    <a className={primary ? 'work-link work-link--primary' : 'work-link'} href={href}>
      {children}<Icon size={15} aria-hidden="true" />
    </a>
  );
}

function Tags({ items }) {
  return <ul className="tech-tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function CompactionTrace() {
  return (
    <a className="trace" href="https://ignis-playground.onrender.com/#tour" aria-label="Open the Ignis 60-second tour">
      <div className="trace-top">
        <span><span className="activity-dot" /> IGNIS / ENGINE INSPECTOR</span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </div>
      <div className="trace-body">
        <div className="trace-phase">
          <span>BEFORE</span>
          <div className="trace-bars" aria-hidden="true"><i /><i /><i /></div>
          <strong>3 tables</strong><small>5 stored rows</small>
        </div>
        <span className="trace-arrow" aria-hidden="true">→</span>
        <div className="trace-phase after">
          <span>AFTER</span>
          <div className="trace-bars" aria-hidden="true"><i /></div>
          <strong>1 table</strong><small>2 stored rows</small>
        </div>
      </div>
      <div className="trace-footer"><span>One recorded compaction</span><span>60-second tour ↗</span></div>
    </a>
  );
}

function OrbitPreview() {
  return (
    <div className="project-visual orbit-visual" aria-hidden="true">
      <div className="orbit-key"><span>CONTACT WINDOWS</span><span>ILLUSTRATION</span></div>
      <div className="orbit-row"><span>01</span><i style={{ '--start': '8%', '--width': '34%' }} /><i style={{ '--start': '57%', '--width': '22%' }} /></div>
      <div className="orbit-row"><span>02</span><i style={{ '--start': '25%', '--width': '32%' }} /></div>
      <div className="orbit-row"><span>03</span><i style={{ '--start': '41%', '--width': '26%' }} /><i style={{ '--start': '76%', '--width': '15%' }} /></div>
    </div>
  );
}

function PdfPreview() {
  return (
    <div className="project-visual pdf-visual" aria-hidden="true">
      <div className="orbit-key"><span>SAMPLE PAGE ORDER</span><span>AFTER EXPORT</span></div>
      <div className="pdf-pages">
        <span><i>1</i><i>2</i><i>3</i></span>
        <b>→</b>
        <span className="pdf-result"><i>3</i><i>1</i></span>
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header" id="top">
        <div className="frame nav-inner">
          <a className="brand" href="#top" aria-label="Sathvik Bhaskar, top of page"><span>SB</span><b>Sathvik Bhaskar</b></a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a><a href="#about">About</a><a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="content" tabIndex={-1}>
        <section className="hero frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="hero-dash" /> SOFTWARE ENGINEERING PORTFOLIO</p>
            <h1 id="hero-title">Sathvik<br />Bhaskar<span>.</span></h1>
            <p className="hero-lead">I build backend systems and web apps. I like tracing what happens underneath the interface, from a database write to a scheduling decision.</p>
            <div className="work-links">
              <Link primary href="#projects" icon={ArrowDown}>Explore projects</Link>
              <Link href={github} icon={Github}>GitHub</Link>
            </div>
          </div>
          <CompactionTrace />
        </section>

        <section id="projects" className="work frame" aria-labelledby="projects-title">
          <div className="section-head">
            <div><p className="eyebrow">01 / PORTFOLIO</p><h2 id="projects-title">Selected work</h2></div>
            <p>Three projects, with code and a way to see what each one does.</p>
          </div>
          <div className="project-grid">
            <article className="project featured" aria-labelledby="ignis-title">
              <div>
                <p className="project-type"><span>01</span> SYSTEMS / STORAGE</p>
                <h3 id="ignis-title">Ignis<span>.</span></h3>
                <p>A C++20 embedded storage engine with a write-ahead log, sorted disk tables, Bloom filters, and compaction.</p>
                <Tags items={['C++20', 'LSM tree', 'Crash recovery']} />
                <div className="work-links">
                  <Link primary href="https://ignis-playground.onrender.com/#tour">Launch engine tour</Link>
                  <Link href={github + '/DB'} icon={Github}>View source</Link>
                </div>
              </div>
              <aside className="engineering-note" aria-label="Ignis engineering highlight">
                <p className="eyebrow">THE ENGINEERING DETAIL</p>
                <p>Compaction can remove the newest stored row. Ignis still preserves the next write sequence when the database reopens.</p>
                <small>The tour shows a real engine trace, not a performance benchmark.</small>
              </aside>
            </article>
            <article className="project" aria-labelledby="orbit-title">
              <OrbitPreview />
              <div className="project-body">
                <p className="project-type"><span>02</span> FULL STACK / SCHEDULING</p>
                <h3 id="orbit-title">OrbitMesh</h3>
                <p>A full-stack research prototype that compares first-come, first-served and priority scheduling for satellite contact windows, using PostgreSQL-backed reservations and a React dashboard.</p>
                <Tags items={['TypeScript', 'Express', 'PostgreSQL', 'React']} />
                <div className="work-links">
                  <Link primary href={github + '/OrbitMesh/blob/master/docs/verification.md'}>See verification</Link>
                  <Link href={github + '/OrbitMesh'} icon={Github}>View source</Link>
                </div>
              </div>
            </article>
            <article className="project" aria-labelledby="pdf-title">
              <PdfPreview />
              <div className="project-body">
                <p className="project-type"><span>03</span> WEB APP / DOCUMENT TOOLS</p>
                <h3 id="pdf-title">EasyPDF</h3>
                <p>A web app for common PDF tasks. The page organizer lets you reorder or remove pages and export a new PDF. Try it with the built-in sample, no upload needed.</p>
                <Tags items={['Python', 'PDF processing', 'Web UI']} />
                <div className="work-links">
                  <Link primary href="https://easypdf-app.onrender.com/organize-pdf">Try the organizer</Link>
                  <Link href={github + '/PDF-converter'} icon={Github}>View source</Link>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="about" className="about frame" aria-labelledby="about-title">
          <div><p className="eyebrow">02 / ABOUT</p><h2 id="about-title">What I work on</h2></div>
          <div>
            <p>I study Electronics and Computer Engineering at VIT. My focus is software: problem solving in C++, backend services, and building interfaces that make technical work easier to understand.</p>
            <p>I’m also interested in applied machine learning. On the hardware side, I’ve worked on Verilog arithmetic for Dilithium.</p>
            <div className="work-links"><Link href={github + '/leetcode'}>C++ problem solving</Link><Link href={github}>More on GitHub</Link></div>
          </div>
        </section>
      </main>
      <footer id="contact" className="site-footer">
        <div className="frame">
          <p className="eyebrow">03 / CONTACT</p>
          <div className="footer-main">
            <h2>Let’s talk.</h2>
            <div className="work-links"><Link primary href={mail} icon={Mail}>Email me</Link><Link href={linkedin} icon={Linkedin}>LinkedIn</Link><Link href={github} icon={Github}>GitHub</Link></div>
          </div>
          <div className="footer-end"><span>Sathvik Bhaskar</span><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
