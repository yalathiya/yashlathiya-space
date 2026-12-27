import React from 'react';
import { experience, education } from '../../data/experience';
import './experience.css';

const Experience = () => (
  <section className="experience-section">
    <div className="container">
      <h2 className="section-title">Experience</h2>
      <ol className="experience-list">
        {experience.map((job) => (
          <li key={job.period} className="experience-item">
            <div className="experience-heading">
              <h3>{job.role}</h3>
              <span className="experience-period">{job.period}</span>
            </div>
            <p className="experience-company">{job.company}</p>
            <ul className="experience-points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h2 className="section-title education-title">Education</h2>
      <div className="experience-item">
        <div className="experience-heading">
          <h3>{education.degree}</h3>
          <span className="experience-period">{education.period}</span>
        </div>
        <p className="experience-company">{education.school}, {education.result}</p>
      </div>
    </div>
  </section>
);

export default Experience;
