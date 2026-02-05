/**
 * Blog Posts Data
 *
 * To add a new post:
 * 1. Copy the template at the bottom of this file
 * 2. Update the id (increment from the last post)
 * 3. Create a unique slug (lowercase-with-hyphens)
 * 4. Fill in title, date (YYYY-MM-DD), excerpt, content, and tags
 * 5. Add it to the blogPosts array
 * 6. Run: npm run build
 * 7. Commit and push to GitHub
 */

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'welcome-to-my-dev-blog',
    title: 'Welcome to My Dev Blog',
    date: '2026-02-05',
    excerpt:
      'Join me as I share my journey through software development, exploring new technologies, and learning along the way.',
    content: `# Welcome to My Dev Blog

This is the beginning of my development blog journey. Here, I'll be sharing:

- Technical tutorials and guides
- Project breakdowns and case studies
- Lessons learned from real-world development
- Tips and tricks I've discovered

## What to Expect

I'm passionate about web development, and I'll be covering topics like:

- React and modern JavaScript
- Web performance optimization
- Developer tools and productivity
- Best practices and design patterns

Stay tuned for more content!`,
    tags: ['intro', 'blogging', 'javascript'],
  },
  {
    id: 2,
    slug: 'getting-started-with-react',
    title: 'Getting Started with React',
    date: '2026-02-04',
    excerpt: 'A beginner-friendly guide to understanding React and its core concepts.',
    content: `# Getting Started with React

React is a powerful JavaScript library for building user interfaces. Let's explore the basics.

## Core Concepts

### Components

Components are the building blocks of React applications. They can be functional or class-based.

\`\`\`jsx
function Welcome() {
  return <h1>Hello, World!</h1>;
}
\`\`\`

### Props

Props allow you to pass data to components.

\`\`\`jsx
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}
\`\`\`

### State

State allows components to manage their own data.

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
\`\`\`

## Next Steps

Practice building small projects and experiment with different React features!`,
    tags: ['react', 'javascript', 'tutorial'],
  },
];

/*
 * NEW POST TEMPLATE
 * Copy this template below and add to the blogPosts array above
 *
  {
    id: 3,
    slug: 'your-post-slug-here',
    title: 'Your Post Title Here',
    date: '2026-02-05',
    excerpt: 'A brief description of your post that appears on the home page.',
    content: `# Your Post Title

Start writing your content here using markdown syntax.

## Subheading

- Bullet points
- More bullets

### Smaller heading

You can use \`inline code\` and code blocks:

\`\`\`javascript
const example = 'Hello World';
console.log(example);
\`\`\`

Write paragraphs normally. Just add blank lines between them.

Another paragraph here.`,
    tags: ['tag1', 'tag2', 'tag3'],
  },
 */
