# Personal Portfolio

A modern, responsive portfolio website built with Next.js and React, featuring dark/light theme support, Garmin running stats, and smooth animations.

## Features

- **Theme Toggle**: Persistent dark and light mode with smooth color transitions
- **Garmin Integration**: Running statistics loaded from the Garmin Connect Personal API once a day
- **Responsive Design**: Fully responsive layout optimized for mobile and desktop viewing
- **Custom Components**: Animated smartwatch display, running stats dashboard, and gradient section transitions
- **Project Showcase**: Featured projects with live links, screenshots, and technology tags
- **Contact Integration**: Direct email with copy-to-clipboard, GitHub, and LinkedIn links

## Demo

[![Live Website](public/website-thumbnail.png)](https://cohen-reiland.vercel.app/)

_Click the image above to go to the website_

## Tech Stack

- Next.js 16.1.1
- React 19.2.3
- TypeScript 5.9.3
- Tailwind CSS 4.1.18
- Framer Motion 12.24.10
- Lucide React (icons)
- Garmin Connect Personal API

## Getting Started

### Prerequisites

- Node.js 20.9.0 or higher
- npm, yarn, pnpm, or bun
- Garmin Connect Personal API key (optional for running stats)

### Setup

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file for the running stats (optional):

```env
GARMIN_PERSONAL_API_KEY=your_api_key
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Usage

Navigate through sections with smooth scrolling:

- **Hero**: Introduction with animated smartwatch component
- **About**: Personal background with running statistics from Garmin
- **Skills**: Programming languages, frameworks, and current learning
- **Projects**: Featured projects with GitHub links and technology stacks
- **Contact**: Direct links to email, GitHub, and LinkedIn

Theme preference persists across sessions. Running stats refresh once a day from Garmin. If Garmin can't be reached, the page shows "Running stats unavailable" instead.

## Project Structure

```
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── about/
│   ├── watch/
│   ├── Navbar.tsx
│   └── ThemeProvider.tsx
├── services/
│   └── garmin.ts
└── public/
```

## Deployment

Deployed on Vercel at [cohen-reiland.vercel.app](https://cohen-reiland.vercel.app/)

## License

MIT License - See [LICENSE](LICENSE) for details

## Author

Cohen Reiland  
Computer Science Sophomore  
North Dakota State University
