import React from 'react';
import { EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import './contact-links.css'
import Reveal from '../shared/Reveal'

const Contact = () => {
    return (
        <section className="section" id="contact">
            <div className="container">
                <Reveal className="contact">
                    <div className="contact__text">
                        <h2 className="section__title">Open to robotics software roles.</h2>
                        <p className="section__lead">
                            Based in Offenburg, Germany. Email is the fastest way to reach me.
                        </p>
                    </div>

                    <div className="contact__actions">
                        <a href="mailto:prakashbharath28@gmail.com" className="btn">
                            <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                            Email me
                        </a>
                        <a href="https://www.linkedin.com/in/bharath-prakash-450596263/" target="_blank" rel="noreferrer" className="btn btn--ghost">
                            <LinkedinLogo size={18} aria-hidden="true" />
                            LinkedIn
                        </a>
                        <a href="https://github.com/Bharath2228" target="_blank" rel="noreferrer" className="btn btn--ghost">
                            <GithubLogo size={18} aria-hidden="true" />
                            GitHub
                        </a>
                    </div>
                    <p className="contact__address mono">prakashbharath28@gmail.com</p>
                </Reveal>
            </div>
        </section>
    )
}

export default Contact
