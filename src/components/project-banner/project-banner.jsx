import React from 'react';
import './project-banner.css';

// Picture at the top of a project card, drawn from the project's icons.
const ProjectBanner = ({ project, size = 'md' }) => {
  const { icon: Icon, extraIcons = [] } = project;
  if (!Icon) return null;

  return (
    <div className={`project-banner project-banner-${size}`} aria-hidden="true">
      <Icon className="project-banner-icon" strokeWidth={1.5} />
      {extraIcons.length > 0 && (
        <div className="project-banner-extras">
          {extraIcons.map((Extra, index) => (
            <span key={index} className="project-banner-extra">
              <Extra strokeWidth={1.75} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectBanner;
