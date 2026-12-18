# Marc Flores Mendoza — Personal Portfolio

CSC436 Project 1: Static Foundations. My personal portfolio, built with semantic HTML, CSS Grid and Flexbox, and vanilla JavaScript. No frameworks and no build step.

## Live Site

https://marcfloresdev.netlify.app/

## Pages

- **Home** (`index.html`): my name, About me with my photo, selected work (KickoffFC and PayCore), experience, education and skills.
- **Projects** (`projects.html`): KickoffFC, PayCore, Pokémon Encyclopedia and Delilah, each with a screenshot carousel, what it does, what it's built with, and links to the live site and code where they're public. A "More on GitHub" section lists the SoccerStarsFC API and Card Viewer.
- **Resume** (`resume.html`): my resume as an embedded PDF, with download and open-in-new-tab buttons.
- **Contact** (`contact.html`): email, LinkedIn and GitHub links, plus a contact form handled by Netlify Forms.
- **Message sent** (`thanks.html`): the page the contact form goes to after sending.

Every page except Contact ends with a "Let's work together" section with email and LinkedIn buttons.

## Features

- Dark theme by default, with a light theme toggle. The choice is saved in `localStorage` and applied before the page paints, so there's no flash.
- Screenshot carousels with previous/next buttons, dots, and left/right arrow keys. Only the visible screenshot is read by screen readers.
- Contact form with a spam honeypot, sent through Netlify Forms.
- Responsive layout from phone to desktop, visible keyboard focus, a skip link, and animations that respect the reduced-motion setting.

## Files

| File | What it holds |
| --- | --- |
| `index.html`, `projects.html`, `contact.html`, `resume.html`, `thanks.html` | The pages |
| `styles.css` | All styles, with the colors for both themes as CSS custom properties at the top |
| `app.js` | Theme toggle and the screenshot carousels |
| `projectAssets/` | Project screenshots, my headshot and my resume PDF |

## Built With

- HTML, CSS and JavaScript
- [Poppins](https://fonts.google.com/specimen/Poppins) and [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts
- [Devicon](https://devicon.dev/) for the skill icons
- Hosted on [Netlify](https://www.netlify.com/), which redeploys on every push to `main`

## Run Locally

This is a static site with no build step.

1. Clone the repo:
   ```
   git clone https://github.com/marcaflores/CSC436Assignment1.git
   cd CSC436Assignment1
   ```
2. Install dev dependencies (just `live-server`):
   ```
   npm install
   ```
3. Start the local server:
   ```
   npm start
   ```
4. Open the URL `live-server` prints in your terminal (defaults to `http://127.0.0.1:8080`).

You can also skip the server and open `index.html` directly in a browser. The contact form only sends on the live Netlify site.
