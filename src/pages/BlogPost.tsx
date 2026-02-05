import { Link, useParams } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import './BlogPost.css';

// Safe markdown-like content renderer
interface MarkdownContentProps {
  content: string;
}

function MarkdownContent({ content }: MarkdownContentProps) {
  const lines = content.split('\n');
  const elements: JSX.Element[] = [];
  let currentParagraph: string[] = [];
  let inCodeBlock = false;
  let codeBlockContent: string[] = [];
  let key = 0;

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const text = currentParagraph.join(' ');
      elements.push(<p key={`p-${key++}`}>{parseInlineFormatting(text)}</p>);
      currentParagraph = [];
    }
  };

  const parseInlineFormatting = (text: string): (string | JSX.Element)[] => {
    const parts: (string | JSX.Element)[] = [];
    const remaining = text;
    let inlineKey = 0;

    // Parse inline code
    const codeRegex = /`([^`]+)`/g;
    let match: RegExpExecArray | null = codeRegex.exec(remaining);
    let lastIndex = 0;

    while (match !== null) {
      if (match.index > lastIndex) {
        parts.push(remaining.substring(lastIndex, match.index));
      }
      parts.push(<code key={`code-${inlineKey++}`}>{match[1]}</code>);
      lastIndex = match.index + match[0].length;
      match = codeRegex.exec(remaining);
    }

    if (lastIndex < remaining.length) {
      parts.push(remaining.substring(lastIndex));
    }

    return parts.length > 0 ? parts : [text];
  };

  for (const line of lines) {
    // Code blocks
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        // End code block
        elements.push(
          <pre key={`pre-${key++}`}>
            <code>{codeBlockContent.join('\n')}</code>
          </pre>,
        );
        codeBlockContent = [];
        inCodeBlock = false;
      } else {
        // Start code block
        flushParagraph();
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    // Headers
    if (line.startsWith('### ')) {
      flushParagraph();
      elements.push(<h3 key={`h3-${key++}`}>{line.substring(4)}</h3>);
    } else if (line.startsWith('## ')) {
      flushParagraph();
      elements.push(<h2 key={`h2-${key++}`}>{line.substring(3)}</h2>);
    } else if (line.startsWith('# ')) {
      flushParagraph();
      elements.push(<h1 key={`h1-${key++}`}>{line.substring(2)}</h1>);
    } else if (line.trim().startsWith('- ')) {
      // List items - collect into a ul
      flushParagraph();
      const listItems: JSX.Element[] = [];
      const listStart = lines.indexOf(line);
      let i = listStart;

      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        listItems.push(
          <li key={`li-${key++}`}>{parseInlineFormatting(lines[i].trim().substring(2))}</li>,
        );
        i++;
      }

      elements.push(<ul key={`ul-${key++}`}>{listItems}</ul>);

      // Skip the lines we've already processed
      const skipCount = i - listStart - 1;
      for (let j = 0; j < skipCount; j++) {
        lines.shift();
      }
    } else if (line.trim() === '') {
      // Empty line - flush paragraph
      flushParagraph();
    } else {
      // Regular text - add to current paragraph
      currentParagraph.push(line);
    }
  }

  // Flush any remaining paragraph
  flushParagraph();

  return <>{elements}</>;
}

function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="blog-post">
        <h1>Post Not Found</h1>
        <p>The blog post you're looking for doesn't exist.</p>
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="blog-post">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>
      <article className="post-content">
        <header className="post-header">
          <h1>{post.title}</h1>
          <p className="post-date">{new Date(post.date).toLocaleDateString()}</p>
          <div className="post-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </header>
        <div className="post-body">
          <MarkdownContent content={post.content} />
        </div>
      </article>
    </div>
  );
}

export default BlogPost;
