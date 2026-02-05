# Quick Deploy Guide

## Adding a New Blog Post

1. **Edit the blog posts file:**
   - Open `src/data/blogPosts.ts`
   - Scroll to the bottom and copy the NEW POST TEMPLATE
   - Add your new post to the `blogPosts` array (before the closing `]`)
   - Update all fields (id, slug, title, date, content, tags)

2. **Preview locally:**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000 to preview your changes

3. **Build and deploy:**
   ```bash
   npm run build
   git add .
   git commit -m "Add new blog post: [Your Post Title]"
   git push origin main
   ```

4. **Verify deployment:**
   - Wait 1-2 minutes for GitHub Actions to complete
   - Visit: https://riyanimam.github.io/benjamin-goku-wikipedia-dev-blog/

## Useful Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Format code
npm run format

# Fix linting issues
npm run lint:fix
```

## Markdown Support in Posts

Your blog post content supports:

- **Headers:** `# H1`, `## H2`, `### H3`
- **Lists:** Start lines with `- `
- **Code:** `` `inline code` `` or ` ```language ` for blocks
- **Paragraphs:** Separate with blank lines

## Tips

- Keep slugs URL-friendly (lowercase, hyphens, no spaces)
- Use descriptive excerpts (2-3 sentences)
- Add relevant tags for better organization
- Write content in markdown format
- Date format: YYYY-MM-DD
