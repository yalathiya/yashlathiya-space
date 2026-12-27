import React from 'react';
import { BookOpen, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { projects } from '../../data/projects';
import ProjectBanner from '../../components/project-banner/project-banner';
import { usePageMeta } from '../../hooks/use-page-meta';
import './projects.css';

const ProjectsPage = () => {
  usePageMeta({
    title: 'Projects',
    description: 'Open-source projects by Yash Lathiya, including Side-Kick, a zero-config API sidecar proxy written in Go.',
    path: '/projects',
  });

  return (
    <div className="projects-page">
      <div className="container">
        <div className="projects-header">
          <h1>Projects</h1>
          <p className="projects-subtitle">
            Open-source projects in backend development and system design. The code for each one is on GitHub.
          </p>
        </div>

        <div className="projects-grid-page">
          {projects.map(project => (
            <Card key={project.id} className="project-card-page">
              <ProjectBanner project={project} size="lg" />
              <CardHeader>
                <CardTitle className="project-title-page">{project.name}</CardTitle>
                <CardDescription className="project-description-page">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="project-highlights">
                  {project.highlights.map(highlight => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="project-tech-stack">
                  {project.techStack.map(tech => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
                <div className="project-links">
                  {project.github && (
                    <Button asChild variant="outline" size="sm">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2" size={16} />
                        View Code
                      </a>
                    </Button>
                  )}
                  {project.articleUrl && (
                    <Button asChild size="sm">
                      <a href={project.articleUrl} target="_blank" rel="noopener noreferrer">
                        <BookOpen className="mr-2" size={16} />
                        Read Article
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
