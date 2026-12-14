# Gonzalo Salas Portfolio
My personal portfolio website. It introduces who I am, shows the projects I've built, and makes it easy to get in touch.
I built it with React and Vite as a single page with tabbed sections, a clean editorial look and a layout that works on any screen.
## Sections
- 
**Projects**: cards for each project with a screenshot, description, tech stack, and links to the live site and the repository
- 
**CV**: coming soon
- 
**About**: my background, from filmmaking in Spain to hospitality in Denmark to web development
- 
**Contact**: my email with a one-click copy button, plus links to GitHub and LinkedIn
## Featured projects
| Project | Description | Links |
| --- | --- | --- |
| UV Index Tracker | Full-stack app for real-time UV levels, safe sun-exposure windows and saved locations | [Live](https://uv-index-tracker.vercel.app/) · [Code](https://github.com/GSS-99/uv-index-tracker) |
| Pete Repeat | Memory game inspired by Simon, with a console-style interface and saved best score | [Live](https://pete-repeat.vercel.app/) · [Code](https://github.com/GSS-99/pete-repeat) |
| Saint Clair Studios | Minimal gallery website for artist Alexander Saint Clair Slatte | [Live](https://saintclairstudios.vercel.app/) · [Code](https://github.com/GSS-99/SaintClairStudios) |
## Features
- 
Tabbed navigation between sections, built with accessible `tablist`, `tab` and `tabpanel` roles
- 
Project cards generated from a single data file, so adding a project is one new entry
- 
Contact links shared from one file and reused in the top bar, About and Contact sections
- 
Copy-to-clipboard email button with a screen reader announcement
- 
Responsive project grid: three columns on desktop, two on tablet, one on phone
- 
Visible keyboard focus styles throughout
## Tech stack
| Technology | Used for |
| --- | --- |
| React 19 | Components, state for the active section, and the copy button |
| Vite | Development server and production build |
| CSS3 | Custom properties for design tokens, Grid, and media queries for responsive layout |
| Google Fonts | Inter for body text, Playfair Display for headings |
| ESLint | Code linting, with React Hooks and React Refresh rules |
No UI libraries or CSS frameworks, just React and hand-written CSS.
## Run locally
You'll need [Node.js](https://nodejs.org/) (current LTS) and npm.
```bash
git clone https://github.com/GSS-99/<repository-name>.git
cd <repository-name>
npm install
npm run dev
```
Then open the local address shown in the terminal (usually `http://localhost:5173`).
| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |
## Project structure
```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/
│   └── projects/          # Project screenshots
│       ├── uvindex.png
│       ├── peterepeat.png
│       └── saintclair.png
└── src/
    
├── main.jsx           # Entry point
    
├── App.jsx            # Layout and section switching
    
├── index.css          # Global styles and design tokens
    
├── assets/
    
│   └── profile.jpeg
    
├── components/
    
│   ├── TopBar.jsx
    
│   ├── Header.jsx
    
│   ├── Nav.jsx
    
│   ├── ProjectCard.jsx
    
│   └── Footer.jsx
    
├── sections/
    
│   ├── Projects.jsx
    
│   ├── CV.jsx
    
│   ├── About.jsx
    
│   └── Contact.jsx
    
└── data/
        
├── projects.js    # Project list shown on the Projects tab
        
└── links.js       # Email and social links
```
To add a new section, create a component in `src/sections/` and add one line to the `SECTIONS` list in `App.jsx`.
## What I learned
- 
Splitting a page into reusable React components and passing data through props
- 
Managing UI state with `useState`, and cleaning up timers with `useEffect` and `useRef`
- 
Keeping content in data files so the components stay simple
- 
Building accessible tabs with ARIA roles and keyboard focus styles
- 
Designing a responsive layout with CSS Grid and custom properties
## Author
**Gonzalo Salas**