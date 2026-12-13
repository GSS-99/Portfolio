# Portfolio Website

## Goals

- Make a strong first impression.
- Feel fast, polished, and look good on both desktop and phone.

## Tech stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/) (build tool and dev server)

## Features

- [ ] Home page with intro text and a button that scrolls to the projects
- [ ] Global styles and responsive layout (desktop and phone)
- [ ] Projects section displayed as a 3 × 2 grid
- [ ] Project detail view
- [ ] About section
- [ ] Contact option
- [ ] Downloadable CV
- [ ] Deployment with a custom domain

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) (current LTS version)
- npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd <project-folder>

# Install dependencies
npm install

# Start the development server
npm run dev
```

The site will be available at the local address shown in the terminal (usually `http://localhost:5173`).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Project structure

```
├── node_modules/      # Installed dependencies (not committed)
├── public/            # Static files (favicon, CV, images)
├── src/
│   ├── assets/        # Images and other assets
│   ├── components/    # Reusable components (Home, Projects, About, Contact…)
│   ├── App.jsx        # Root component
│   ├── index.css      # Global styles
│   └── main.jsx       # Entry point
├── .gitignore
├── eslint.config.js   # ESLint configuration
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js     # Vite configuration
```

*The structure may change as the project grows.*

## Design

The color palette and page layout are planned in Figma. Style direction: clean, modern, confident but not cold, with plenty of whitespace and good typography. Animations should stay subtle.

## Author

Built by Gonzalo Salas, software developer.