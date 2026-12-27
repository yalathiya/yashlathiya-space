import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { profileData } from '../../data/profileData';
import { blogPosts } from '../../data/blogPosts';
import { projects } from '../../data/projects';
import { skillGroups } from '../../data/experience';
import Experience from '../../components/experience/experience';
import ProjectBanner from '../../components/project-banner/project-banner';
import { usePageMeta } from '../../hooks/use-page-meta';
import './home.css';

const HomePage = () => {
  const featuredPosts = blogPosts.filter(post => post.published).slice(0, 3);
  const featuredProjects = projects.filter(project => project.featured).slice(0, 3);

  usePageMeta({
    description: 'Yash Lathiya, software engineer in Ahmedabad. Builds backend systems with C#, ASP.NET Core, MySQL and Redis.',
    path: '/',
  });

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{profileData.name}</h1>
            <p className="hero-subtitle">{profileData.title}</p>
            <p className="hero-tagline">{profileData.tagline}</p>
            <p className="hero-stack">{profileData.stack} · {profileData.location}</p>
            <div className="hero-actions">
              <Button asChild size="lg" className="cta-button">
                <Link to="/projects">
                  View Projects
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2" />
                  Resume
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <Card key={group.name} className="skill-card">
                <CardContent className="skill-content">
                  <h3>
                    <span className="skill-icon"><group.icon aria-hidden="true" /></span>
                    {group.name}
                  </h3>
                  <div className="tech-stack">
                    {group.items.map((item) => (
                      <Badge key={item} variant="secondary">{item}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Experience />

      {/* Featured Projects Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
            <Button asChild variant="ghost">
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="project-card">
                <ProjectBanner project={project} />
                <CardHeader>
                  <CardTitle>{project.name}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="tech-stack">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                  <a className="project-code-link" href={project.github} target="_blank" rel="noopener noreferrer">
                    View code on GitHub <ArrowRight size={16} />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts Section */}
      <section className="blog-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Latest Articles</h2>
            <Button asChild variant="ghost">
              <Link to="/blog">
                View All Posts
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
          <div className="blog-grid">
            {featuredPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="blog-card-link">
                <Card className="blog-card">
                  <CardHeader>
                    <div className="blog-meta">
                      <span className="blog-date">{post.date}</span>
                      <span className="blog-read-time">{post.readTime}</span>
                    </div>
                    <CardTitle className="blog-title">{post.title}</CardTitle>
                    <CardDescription>{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="blog-tags">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                    <div className="read-more-link">
                      Read More <ArrowRight size={16} />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
