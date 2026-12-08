"use client";
import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { asset, hero } from "../lib/content";
import { Arrow } from "./Icons";

// Types each phrase, holds it, deletes it, moves on: the original site's rotating headline.
function useTyping(phrases) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(phrases[0]);
      return;
    }
    const full = phrases[i % phrases.length];
    let delay = deleting ? 35 : 75;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 350;
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, phrases]);

  return text;
}

export function Hero() {
  const typed = useTyping(hero.rotate);
  return (
    <section className="banner" id="home" style={{ backgroundImage: `url(${asset("/img/banner.jpg")})` }}>
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={7} xl={7} className="banner-copy">
            <span className="tagline">{hero.tagline}</span>
            <h1>
              Hi, I&apos;m Vaibhav.
              <span className="typed" aria-label={hero.rotate.join(" ")}>
                <span aria-hidden="true">{typed}</span>
                <span className="caret" aria-hidden="true" />
              </span>
            </h1>
            <p>{hero.intro}</p>
            <div className="banner-cta">
              <a href="#projects" className="btn-cta">
                See my work <Arrow />
              </a>
              <a href="#connect" className="btn-ghost">Get in touch</a>
            </div>
          </Col>
          <Col xs={12} md={5} xl={5} className="text-center">
            <div className="portrait">
              <img src={asset("/img/vaibhav.webp")} alt="Vaibhav Khandelwal" width="440" height="440" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
