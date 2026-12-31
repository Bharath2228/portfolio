import React from 'react';
import { ArrowRight, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import "./home.css";

export const Home = () => {
  return (
    <section className="hero" id="top">
      <div className="hero__text container">
        <p className="hero__eyebrow">Robotics Software Engineer</p>

        <h1 className="hero__title">Bharath Prakash</h1>

        <div className="hero__actions">
          <a href="#projects" className="btn">
            View projects <ArrowRight size={18} weight="bold" aria-hidden="true" />
          </a>
          <a href="mailto:prakashbharath28@gmail.com" className="btn btn--ghost">Email me</a>
          <span className="hero__socials">
            <a href="https://github.com/Bharath2228" target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubLogo size={22} />
            </a>
            <a href="https://www.linkedin.com/in/bharath-prakash-450596263/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinLogo size={22} />
            </a>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Home;
