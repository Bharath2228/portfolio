import React from 'react';
import './about.css';
import Reveal from '../shared/Reveal';
import Portrait from '../../assets/Profile-Pic-Cropped.webp';

const facts = [
  { label: 'Based in', value: 'Offenburg, Germany' },
  { label: 'Studying', value: 'M.Sc. Communication and Media Engineering, Hochschule Offenburg (2025 - present)' },
  { label: 'Degree', value: 'B.E. Electronics and Instrumentation, M S Ramaiah Institute of Technology (2019 - 2023)' },
];

// Portrait beside a short story and the key facts (education included).
const About = () => (
  <section className="section" id="about">
    <div className="container about">
      <Reveal className="about__photo">
        <img src={Portrait} alt="Bharath Prakash" loading="lazy" />
      </Reveal>

      <Reveal className="about__body">
        <h2 className="section__title">From space station software to robot arms.</h2>
        <div className="about__text">
          <p>
            I spent two years as a software engineer at Boeing on the International Space Station
            program, automating large database migrations and modernising legacy tools.
          </p>
          <p>
            Today I work at the Work-Life Robotics Institute, where I build the real-time ROS 2 stack
            for a 7-DoF Kassow cobot: a C++ ros2_control hardware interface, MoveIt 2 planning with a
            custom safety check, and a vision-guided pick-and-place application.
          </p>
        </div>

        <dl className="about__facts">
          {facts.map((fact) => (
            <div className="about__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);

export default About;
