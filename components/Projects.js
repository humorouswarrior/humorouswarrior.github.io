import { Col, Container, Row } from "react-bootstrap";
import { CRED_DEMO_URL, DEMO_URLS, asset, featured, more } from "../lib/content";
import { External, GitHub } from "./Icons";
import { Reveal } from "./Reveal";

function Featured({ p, flip }) {
  const demo = p.demo === "cred" ? CRED_DEMO_URL : DEMO_URLS[p.demo] || null;
  return (
    <Row className={`project align-items-center g-4 g-lg-5 ${flip ? "flex-lg-row-reverse" : ""}`}>
      <Col lg={7}>
        <Reveal>
          <a className="proj-imgbx" href={demo || p.source} aria-label={`${p.name}: ${demo ? "live demo" : "source"}`}>
            <img src={asset(p.media)} alt={p.alt} loading="lazy" />
            <span className="proj-txtx">
              <h4>{p.name}</h4>
              <span>{demo ? "Open the live demo" : "View the source"}</span>
            </span>
          </a>
        </Reveal>
      </Col>
      <Col lg={5}>
        <Reveal delay={120} className="proj-copy">
          <span className="kicker">{p.kicker}</span>
          <h3>{p.name}</h3>
          <p className="problem">{p.problem}</p>
          <p>{p.built}</p>
          <ul className="results">
            {p.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <div className="tags">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="proj-actions">
            {demo && (
              <a className="btn-cta small" href={demo}>
                Live demo <External />
              </a>
            )}
            <a className="btn-ghost small" href={p.source}>
              <GitHub /> Source
            </a>
          </div>
        </Reveal>
      </Col>
    </Row>
  );
}

export function Projects() {
  return (
    <section className="section project-section" id="projects">
      <Container>
        <Reveal>
          <h2 className="section-title">Projects</h2>
          <p className="lead-muted">
            AI tools built around one rule: the model&apos;s output is checked against the source (code,
            documents or a database) before anyone sees it. Each was measured on its own evaluation set.
          </p>
        </Reveal>
        {featured.map((p, n) => (
          <Featured key={p.name} p={p} flip={n % 2 === 1} />
        ))}
        <Reveal>
          <h3 className="more-title">Also in the same stack</h3>
        </Reveal>
        <Row className="g-3">
          {more.map((m, n) => (
            <Col key={m.name} xs={12} sm={6} lg={3}>
              <Reveal delay={n * 80} className="h-100">
                <div className="mini-card">
                  <h4>{m.name}</h4>
                  <p>{m.text}</p>
                  <span className="mini-links">
                    <a className="mini-link" href={m.href}>
                      <GitHub /> Source
                    </a>
                    {DEMO_URLS[m.demo] && (
                      <a className="mini-link" href={DEMO_URLS[m.demo]}>
                        Live demo <External />
                      </a>
                    )}
                  </span>
                </div>
              </Reveal>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
