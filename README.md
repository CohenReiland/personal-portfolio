# Personal Portfolio

My portfolio website, built with Next.js and React around a working Garmin-style watch. It loads my projects from GitHub and my running stats from Garmin.

## Features

- **Interactive Watch**: Press UP and DOWN to change screens, or START to open Career Stats
- **Career Stats**: A full-screen watch with stats from GitHub, Garmin, and my NeetCode repo
- **Pinned Projects**: Project cards load from my pinned GitHub repositories
- **Running Stats**: Totals and personal records from the Garmin Connect Personal API
- **Light and Dark Themes**: Dark by default, and your choice is saved
- **Responsive and Accessible**: Works on phones, with the keyboard, and with animations turned off

## Demo

[![Live Website](public/website-thumbnail.png)](https://cohen-reiland.vercel.app/)

_Click the image above to go to the website_

## Tech Stack

- Next.js 16.5.2
- React 19.2.3
- TypeScript 5.9.3
- Tailwind CSS 4.1.18
- Framer Motion 12.24.10
- Lucide React (icons)
- GitHub GraphQL API
- Garmin Connect Personal API

## Getting Started

### Prerequisites

- Node.js 20.9.0 or higher
- npm
- GitHub personal access token (optional, for projects and GitHub stats)
- Garmin Connect Personal API key (optional, for running stats)

### Setup

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file (optional):

```env
GITHUB_TOKEN=your_token
GARMIN_PERSONAL_API_KEY=your_api_key
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Check Your Changes

Runs the Prettier check, ESLint, and a production build:

```bash
npm run check
```

## Usage

- **Home**: Introduction and the watch
- **About**: Background and running stats
- **Skills**: Languages, frameworks, and tools
- **Projects**: Pinned GitHub repositories
- **Contact**: Email, GitHub, LinkedIn, and a resume download

In Career Stats, change pages with the buttons, scroll wheel, arrow keys, or by swiping. Press BACK or Esc to exit. Add `#stats` to the website's address to open it directly.

GitHub data refreshes about once an hour and Garmin data once a day. If one of them can't be reached, the rest of the website still works.

## Project Structure

```
├── app/             # Page, layout, and theme colors
├── components/      # One folder for each section of the page
│   ├── home/
│   │   ├── stats/   # Full-screen Career Stats
│   │   └── watch/   # The watch and its screens
│   ├── navbar/
│   ├── about/
│   ├── skills/
│   ├── projects/
│   ├── contact/
│   └── footer/
├── services/        # One file for each data source
│   ├── garmin.ts
│   ├── github.ts
│   └── neetcode.ts
└── public/          # Images
```

## Deployment

Deployed on Vercel at [cohen-reiland.vercel.app](https://cohen-reiland.vercel.app/)

## License

MIT License - See [LICENSE](LICENSE) for details

## Author

Cohen Reiland  
Computer Science Senior  
North Dakota State University
