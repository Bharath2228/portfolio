import React from 'react';
import Reveal from './Reveal';

// Every home section opens with a plain headline and an optional short lead.
const SectionHead = ({ title, lead }) => (
  <Reveal as="header" className="section__head">
    <h2 className="section__title">{title}</h2>
    {lead && <p className="section__lead">{lead}</p>}
  </Reveal>
);

export default SectionHead;
