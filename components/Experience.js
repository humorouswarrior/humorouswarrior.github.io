import { Container } from "react-bootstrap";
import { experience } from "../lib/content";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section className="section" id="experience">
      <Container>
        <Reveal>
          <h2 className="section-title">Experience</h2>
        </Reveal>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company}>
              <Reveal className="job">
                <div className="job-head">
                  <h3>
                    {job.company} <span>· {job.role}</span>
                  </h3>
                  <span className="when">{job.when}</span>
                </div>
                <p className="story">{job.story}</p>
                {job.points.length > 0 && (
                  <ul>
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                <div className="tags">
                  {job.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
