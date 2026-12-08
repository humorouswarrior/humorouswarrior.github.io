import { Col, Container, Row } from "react-bootstrap";
import { focus } from "../lib/content";
import { icons } from "./Icons";
import { Reveal } from "./Reveal";

export function Focus() {
  return (
    <section className="focus" id="about">
      <Container>
        <div className="focus-bx">
          <Reveal>
            <h2>What I do</h2>
            <p className="lead-muted">
              Two worlds that turn out to want the same thing: systems that are precise, observable and
              hard to fool. I work on the network side at Ciena and on the AI side in my own projects.
            </p>
          </Reveal>
          <Row className="g-4">
            {focus.map((f, n) => {
              const Icon = icons[f.icon];
              return (
                <Col key={f.title} xs={12} sm={6} lg={3}>
                  <Reveal delay={n * 90} className="focus-card">
                    <span className="focus-icon"><Icon /></span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </Reveal>
                </Col>
              );
            })}
          </Row>
        </div>
      </Container>
    </section>
  );
}
