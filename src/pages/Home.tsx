import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Dev Blog</h1>
        <p>Exploring code, one post at a time</p>
      </section>

      <section className="posts">
        <h2>Recent Posts</h2>
        <div className="posts-grid">
          {blogPosts.map((post) => (
            <article key={post.id} className="post-card">
              <Link to={`/post/${post.slug}`} className="post-link">
                <h3>{post.title}</h3>
                <p className="post-date">{new Date(post.date).toLocaleDateString()}</p>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
