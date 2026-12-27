# yashlathiya.in

Source of my portfolio and blog, live at [www.yashlathiya.in](https://www.yashlathiya.in).

## Run it locally

```bash
yarn install
yarn start      # http://localhost:3000
yarn build      # production files in build/
```

## Where things are

| Path | What it holds |
|---|---|
| `src/data/profileData.js` | Name, title, tagline, links and interests |
| `src/data/experience.js` | Skills, work experience and education |
| `src/data/projects.js` | Project cards |
| `src/data/blogPosts.js` | List of blog posts, newest first |
| `public/blogs/` | Blog posts in Markdown |
| `src/pages/` | One folder per page |

## Add a blog post

1. Add the Markdown file to `public/blogs/`.
2. Add an entry at the top of `src/data/blogPosts.js` with the file's name.
3. Add its address to `public/sitemap.xml`.
