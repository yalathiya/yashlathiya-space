import { useEffect } from 'react';

const SITE_NAME = 'Yash Lathiya';
const SITE_URL = 'https://www.yashlathiya.in';

const setAttribute = (selector, attribute, value) => {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
};

// Sets the title, description and canonical address for the current page.
// The defaults live in public/index.html.
export const usePageMeta = ({ title, description, path }) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Software Engineer`;
    document.title = fullTitle;
    setAttribute('meta[property="og:title"]', 'content', fullTitle);

    if (description) {
      setAttribute('meta[name="description"]', 'content', description);
      setAttribute('meta[property="og:description"]', 'content', description);
    }

    const url = `${SITE_URL}${path || '/'}`;
    setAttribute('link[rel="canonical"]', 'href', url);
    setAttribute('meta[property="og:url"]', 'content', url);
  }, [title, description, path]);
};
