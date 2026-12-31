import React from 'react';
import './about.css';
import Reveal from '../shared/Reveal';
import Portrait from '../../assets/Profile-Pic-Cropped.webp';

const facts = [
  {
    label: 'Studying',
    value: 'M.Sc. Communication and Media Engineering',
    focus: 'Specialization in Computer Science',
    detail: 'Hochschule Offenburg',
    period: '2025 - present',
  },
  {
    label: 'Degree',
    value: 'B.E. Electronics and Instrumentation',
    detail: 'M S Ramaiah Institute of Technology',
    period: '2019 - 2023',
  },
];

// Portrait on the left; story and education on the right, within the photo's height.
const About = () => (
  <section className="section" id="about">
    <div className="container about">
      <Reveal className="about__photo">
        <img src={Portrait} alt="Bharath Prakash" loading="lazy" />
      </Reveal>

      <Reveal className="about__body">
        <h2 className="section__title">About me</h2>
        <p className="about__place">Offenburg, Germany</p>
        <div className="about__text">
          <p>
            I spent two years as a software engineer at Boeing on the International Space Station
            program, automating large database migrations and modernizing legacy tools.
          </p>
          <p>
            I'm now doing my master's at Hochschule Offenburg. I'm also a research assistant at the
            Work-Life Robotics Institute, where I program a 7-axis robot arm to pick and place
            objects. I enjoy robotics and computer vision the most, and I want to build my career in
            them.
          </p>
        </div>

        <dl className="about__facts">
          {facts.map((fact) => (
            <div className="about__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd className="about__value">{fact.value}</dd>
              {fact.focus && <dd>{fact.focus}</dd>}
              {fact.detail && <dd>{fact.detail}</dd>}
              {fact.period && <dd>{fact.period}</dd>}
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);

export default About;
