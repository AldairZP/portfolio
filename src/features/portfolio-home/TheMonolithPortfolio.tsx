import type { FormEvent } from "react";
import "./components/MonolithNav/MonolithNav.css";
import "./components/MonolithHero/MonolithHero.css";
import "./components/ProjectCard/ProjectCard.css";
import "./components/MonolithExperience/MonolithExperience.css";
import "./components/MonolithTechnologies/MonolithTechnologies.css";
import "./components/MonolithEducation/MonolithEducation.css";
import "./components/MonolithCTA/MonolithCTA.css";
import "./components/MonolithContact/MonolithContact.css";
import "./components/MonolithFooter/MonolithFooter.css";
import "./components/MonolithMobileSocial/MonolithMobileSocial.css";
import "./TheMonolithPortfolio.css";
import {
  education,
  experiences,
  hero,
  navItems,
  socialLinks,
  technologies,
} from "./theMonolithData";
import { MonolithNav } from "./components/MonolithNav/MonolithNav";
import { MonolithHero } from "./components/MonolithHero/MonolithHero";
import { MonolithExperience } from "./components/MonolithExperience/MonolithExperience";
import { MonolithTechnologies } from "./components/MonolithTechnologies/MonolithTechnologies";
import { MonolithEducation } from "./components/MonolithEducation/MonolithEducation";
import { MonolithCTA } from "./components/MonolithCTA/MonolithCTA";
import { MonolithContact } from "./components/MonolithContact/MonolithContact";
import { MonolithFooter } from "./components/MonolithFooter/MonolithFooter";
import { MonolithMobileSocial } from "./components/MonolithMobileSocial/MonolithMobileSocial";

export default function TheMonolithPortfolio() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="monolith-page">
      <MonolithNav navItems={navItems} socialLinks={socialLinks} />

      <main className="monolith-shell monolith-main">
        <MonolithHero
          title={[hero.title]}
          description={hero.description}
          image={"/src/assets/portfolio-home/pc.png"}
          imageAlt={hero.imageAlt}
        />

        <section className="monolith-section monolith-reveal" id="about">
          <div className="monolith-section-headline">
            <h2>About</h2>
          </div>

          <div className="monolith-about-body">
            <p>
              I'm a software engineer working with{" "}
              <strong>.NET, C#, ASP.NET, React, and TypeScript</strong>. I
              design systems with clean architecture—every layer and boundary
              earns its place by solving a real problem.
            </p>

            <p>
              I build <strong>CI/CD pipelines</strong> that ship code with
              confidence, and I design services that communicate reliably across
              distributed boundaries. My focus is on creating systems that teams
              can maintain and scale without friction.
            </p>

            <p>
              I'm working toward{" "}
              <strong>backend engineering and software architecture</strong>:
              distributed systems, API design, and the infrastructure that keeps
              everything running—from the container to the pipeline, from the
              database to the contract.
            </p>
          </div>
        </section>

        {/* Projects will return when there is live work to show. */}

        <MonolithExperience experiences={experiences} />

        <MonolithTechnologies technologies={technologies} />

        <MonolithEducation education={education} />

        <MonolithCTA />

        <MonolithContact onSubmit={handleSubmit} />
      </main>

      <MonolithMobileSocial />
      <MonolithFooter socialLinks={socialLinks} />
    </div>
  );
}
