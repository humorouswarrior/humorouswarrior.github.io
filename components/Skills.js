import { Col, Container, Row } from "react-bootstrap";
import { education, skills } from "../lib/content";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section className="section" id="skills">
      <Container>
        <div className="skill-bx">
          <Reveal>
            <h2>Tech stack</h2>
            <p className="lead-muted">What I use at work and in my own projects.</p>
          </Reveal>
          <div className="skill-groups">
            {skills.map((g, n) => (
              <Reveal key={g.group} delay={n * 70} className="skill-group">
                <h3>{g.group}</h3>
                <div className="chips">
                  {g.items.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Row className="g-3 mt-4">
          {education.map((e, n) => (
            <Col key={e.title} md={4}>
              <Reveal delay={n * 80} className="edu-card">
                <h3>{e.title}</h3>
                <p>{e.where}</p>
                {e.note && <span>{e.note}</span>}
              </Reveal>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
