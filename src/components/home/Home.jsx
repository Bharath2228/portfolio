import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import "./home.css";
import CellPhoto from "../../assets/wlri-cobot-arm.jpg";

export const Home = () => {
  return (
    <section className="hero" id="top">
      <div className="hero__grid container">
        <div className="hero__text">
          <p className="hero__eyebrow">Robotics Software Engineer</p>

          <h1 className="hero__title">Bharath Prakash</h1>

          <p className="hero__sub">
            I build real-time ROS 2 control, motion planning and perception for
            industrial robot arms.
          </p>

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

        <figure className="hero__media">
          <img
            src={CellPhoto}
            alt="Kassow KR1410 cobot in the Work-Life Robotics Institute cell"
            className="hero__img"
            fetchpriority="high"
          />
          <figcaption className="hero__caption">
            <span>Kassow KR1410 cell, Work-Life Robotics Institute</span>
            <Link to="/experience/work-life-robotics" className="hero__caption-link">
              See the robot cell <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Home;
