"use client";
import { useEffect, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { links } from "../lib/content";
import { GitHub, LinkedIn, Mail } from "./Icons";

const sections = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      let current = "home";
      for (const [id] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Navbar expand="md" fixed="top" variant="dark" className={scrolled ? "scrolled" : ""} collapseOnSelect>
      <Container>
        <Navbar.Brand href="#home" className="brand">
          <span className="brand-mark">VK</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="ms-auto">
            {sections.map(([id, label]) => (
              <Nav.Link key={id} href={`#${id}`} className={active === id ? "active" : ""}>
                {label}
              </Nav.Link>
            ))}
          </Nav>
          <span className="navbar-text">
            <span className="social-icon">
              <a href={links.linkedin} aria-label="LinkedIn"><LinkedIn /></a>
              <a href={links.github} aria-label="GitHub"><GitHub /></a>
              <a href={links.email} aria-label="Email"><Mail /></a>
            </span>
            <a href="#connect" className="vvd"><span>Let&apos;s connect</span></a>
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
