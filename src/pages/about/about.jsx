import React from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { profileData } from '../../data/profileData';
import { usePageMeta } from '../../hooks/use-page-meta';
import './about.css';

const AboutPage = () => {
  usePageMeta({
    title: 'About',
    description: 'Yash Lathiya builds accounting, tax and production systems in C#, .NET and MySQL at RKIT Software, and leads a team of 3 developers.',
    path: '/about',
  });

  return (
    <div className="about-page">
      <div className="container">
        <div className="about-hero">
          <h1>About Me</h1>
          <p className="about-subtitle">Software Engineer • Backend Development • Databases</p>
        </div>

        <div className="about-content">
          <Card className="bio-card">
            <CardContent className="bio-content">
              <h2>Hello! I'm Yash Lathiya</h2>
              <p>{profileData.bio}</p>
              <p>
                I joined RKIT as an intern in January 2024, became a full stack developer that July,
                and have been a senior full stack developer since November 2026. I work on modules
                end to end, from analysis and design to testing and deployment.
              </p>
              <p>
                When I'm not coding for work, I read about database internals, write technical
                articles and build open-source tools like Side-Kick, an API sidecar proxy in Go.
              </p>
            </CardContent>
          </Card>

          <div className="interests-detail">
            <h2>What I Focus On</h2>
            <div className="interests-list">
              {profileData.interests.map((interest) => (
                <Card key={interest.name} className="interest-detail-card">
                  <CardContent className="interest-detail-content">
                    <h3>{interest.name}</h3>
                    <p>{interest.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="contact-cta">
            <h2>Let's Connect</h2>
            <p>I'm always open to interesting conversations and collaboration opportunities.</p>
            <div className="social-buttons">
              <Button asChild size="lg" className="social-btn">
                <a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2" />
                  Resume
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="social-btn">
                <a href={profileData.social.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2" />
                  GitHub
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="social-btn">
                <a href={profileData.social.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="social-btn">
                <a href={`mailto:${profileData.social.email}`}>
                  <Mail className="mr-2" />
                  Email Me
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
