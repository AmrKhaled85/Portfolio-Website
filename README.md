# Amr Khaled — Developer Portfolio

A modern, responsive Developer Portfolio web application built with React 19, Vite, TypeScript, Framer Motion, and Tailwind CSS.

## Features

- **Responsive Design**: Modern UI with smooth micro-animations powered by Framer Motion.
- **Interactive Project Showcase**: Comprehensive portfolio layout with filterable project categories and interactive project detail modals.
- **Experience & Skill Matrix**: Highlighting front-end engineering, backend integration, and workflow toolsets.
- **Zero-Backend Email Integration**: Native `mailto:` form integration that opens a pre-filled draft in the user's default email client.
- **Multi-Platform Deployment Ready**: Configured out-of-the-box for seamless one-click deployment on **Vercel**, **Netlify**, or any static web hosting provider.

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Framer Motion, Tailwind CSS v4, Lucide React, React Icons.
- **Architecture**: Single Page Application (SPA) with client-side routing (`react-router-dom`).

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm / npm / yarn

### Installation

Clone the repository and install dependencies:

```bash
pnpm install
```

### Local Development

Start the development server:

```bash
pnpm dev
```

Or from the client directory:

```bash
cd apps/client
pnpm dev
```

Open `http://localhost:3100` in your browser.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub / GitLab.
2. Import your repository into [Vercel](https://vercel.com).
3. Vercel will automatically detect `vercel.json` and build using:
   - **Framework Preset**: Vite
   - **Build Command**: `pnpm --filter client build`
   - **Output Directory**: `apps/client/dist`

### Deploy to Netlify

1. Connect your repository to [Netlify](https://netlify.com).
2. Netlify will read the included `netlify.toml`:
   - **Build Command**: `pnpm --filter client build`
   - **Publish Directory**: `apps/client/dist`

### Deploy to Cloudflare Pages or Any Static Host

1. Build the production output:
   ```bash
   pnpm build
   ```
2. Upload the contents of `apps/client/dist` to your static host.

## Project Structure

```txt
developer_portfolio/
├── apps/
│   └── client/             # React 19 / Vite Application
│       ├── public/          # Static assets & _redirects
│       └── src/
│           ├── components/  # UI & Section components
│           ├── data/        # Portfolio content & data model
│           ├── pages/       # Portfolio pages
│           └── index.css    # Global CSS & Tailwind styling
├── vercel.json              # Vercel deployment configuration
├── netlify.toml             # Netlify deployment configuration
└── package.json             # Root workspace package.json
```

## License

MIT © [Amr Khaled](https://github.com/AmrKhaled85)
