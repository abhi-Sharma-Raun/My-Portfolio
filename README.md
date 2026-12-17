# Abhinandan Sharma's engineering portfolio

A static site built with HTML, CSS and vanilla JavaScript.

## Run locally

Run `npm install`, then `npm run dev`. Open the local URL printed by Vite.

To create a static build, run `npm run build`. The generated site is written to `dist/` and can be previewed with `npm run preview`.

## Add a project

Open `src/projects.js` and copy an existing project object into the `projects` array. Give it a unique lowercase ID with hyphens and update its category, title, description, technology list, implementation highlights and links. Array order sets display output. Use one or more links to the repository, demo or documentation.

Keep the description focused on the problem and use the highlights to explain what you built. Add a measured outcome when you can explain how you measured it.

## Update and host

- Edit `index.html` for your bio, internship, skills, education and contact links.
- Replace `src/resume.pdf` with the résumé you intend to share.
- Edit `src/styles.css` for visual changes.
- For static hosting, publish the contents of `dist/`. The site needs no build command, npm packages or server API.
