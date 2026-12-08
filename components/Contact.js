import { Col, Container, Row } from "react-bootstrap";
import { asset, links } from "../lib/content";
import { GitHub, LinkedIn, Mail } from "./Icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <footer className="footer" id="connect" style={{ backgroundImage: `url(${asset("/img/footer.jpg")})` }}>
      <Container>
        <Reveal className="connect-bx">
          <Row className="align-items-center g-4">
            <Col lg={7}>
              <h2>Let&apos;s build something reliable.</h2>
              <p>
                I&apos;m happy to talk about network automation, verifiable AI, or a role where both matter.
                Email is the quickest way to reach me.
              </p>
            </Col>
            <Col lg={5} className="connect-actions">
              <a className="btn-light-cta" href={links.email}>
                <Mail /> {links.emailText}
              </a>
              <div className="connect-row">
                <a className="btn-outline-light-cta" href={links.linkedin}>
                  <LinkedIn /> LinkedIn
                </a>
                <a className="btn-outline-light-cta" href={links.github}>
                  <GitHub /> GitHub
                </a>
              </div>
            </Col>
          </Row>
        </Reveal>
        <div className="footer-bottom">
          <span className="brand-mark">VK</span>
          <p>© {new Date().getFullYear()} Vaibhav Khandelwal · Built with Next.js and React-Bootstrap</p>
        </div>
      </Container>
    </footer>
  );
}
