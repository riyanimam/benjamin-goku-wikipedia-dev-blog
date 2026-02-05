# Benjamin Goku Wikipedia - Dev Blog

A modern, responsive dev blog built with React and Vite. This blog showcases my development journey, tutorials, and insights into web development.

## Features

- ⚡ Fast and modern with Vite
- ⚛️ Built with React 18
- 🔷 Fully typed with TypeScript
- 🎨 Clean and responsive design
- 🔍 SEO-friendly structure
- 📱 Mobile-first approach
- 🎯 Simple routing with React Router

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety and enhanced DX
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Biome** - Fast linting and formatting

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/riyanimam/benjamin-goku-wikipedia-dev-blog.git
cd benjamin-goku-wikipedia-dev-blog
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## Adding New Blog Posts

### Quick Workflow

1. **Edit** `src/data/blogPosts.ts` - Copy the template at the bottom and fill in your content
2. **Preview** - Run `npm run dev` to see your changes locally
3. **Deploy** - Run these commands:
   ```bash
   npm run build
   git add .
   git commit -m "Add new post: Your Post Title"
   git push origin main
   ```
4. **Wait** - GitHub Actions will automatically deploy in 1-2 minutes

💡 **Tip:** See [DEPLOY.md](DEPLOY.md) for detailed instructions and markdown syntax guide.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (includes TypeScript compilation)
- `npm run deploy` - Build and show deployment reminder
- `npm run preview` - Preview production build
- `npm run lint` - Run Biome linter
- `npm run lint:fix` - Fix linting issues
- `npm run format` - Format code with Biome

## Project Structure

```
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── BlogPost.tsx
│   │   └── About.tsx
│   ├── data/           # Blog post data
│   │   └── blogPosts.ts
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # App entry point
│   ├── vite-env.d.ts   # Vite type definitions
│   └── index.css       # Global styles
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
├── tsconfig.node.json  # TypeScript config for Node
├── biome.json          # Biome configuration
└── package.json        # Project dependencies
```

## Deployment

### Deploying to GitHub Pages

This project is configured to deploy automatically to GitHub Pages. Follow these steps:

1. **Enable GitHub Pages in your repository:**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under "Build and deployment", set **Source** to "GitHub Actions"

2. **Push to the main branch:**
   ```bash
   git add .
   git commit -m "Setup GitHub Pages deployment"
   git push origin main
   ```

3. **Automatic deployment:**
   - The GitHub Action will automatically build and deploy your site
   - Your site will be available at: `https://riyanimam.github.io/benjamin-goku-wikipedia-dev-blog/`

### Manual Build

To build the project for production:

```bash
npm run build
```

The `dist/` folder will contain the production-ready files that can be deployed to any static hosting service (Netlify, Vercel, etc.).

## License

MIT License - see [LICENSE](LICENSE) file for details

## Author

Riyan Imam
