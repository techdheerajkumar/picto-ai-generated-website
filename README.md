# Picto — AI-generated portfolio website

A single-page React portfolio site built from the free
[Picto Personal Portfolio](https://www.figma.com/community) Figma Community template.

## Run it

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

## Project layout

- `src/components/` — one React component per page section (Header, Hero, About, Work Process, Portfolio, Blog, Services, Clients, Testimonial, Contact, Footer)
- `src/data.js` — all text, images and links; edit this to change the content
- `src/styles/index.css` — styles, using the Figma file's colours and type styles
- `public/assets/` — images and icons used by the page
- `assets-src/` — original full-size Figma exports; run `npm run optimize-assets` to regenerate the web-ready versions in `public/assets/`

The contact form validates input but has no backend yet.
