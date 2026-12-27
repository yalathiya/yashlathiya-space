import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { usePageMeta } from '../../hooks/use-page-meta';
import './notfound.css';

const NotFoundPage = () => {
  usePageMeta({ title: 'Page not found' });

  return (
    <div className="notfound-page">
      <h1>Page not found</h1>
      <p>This address doesn't match any page on the site.</p>
      <Button asChild size="lg">
        <Link to="/">Go to the home page</Link>
      </Button>
    </div>
  );
};

export default NotFoundPage;
