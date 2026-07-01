import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FaArrowLeft, FaClock } from 'react-icons/fa';
import { fetchBlogBySlug } from '../api/client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function BlogPost() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchBlogBySlug(slug).then(d => setBlog(d)).catch(() => setError(true)).finally(() => setLoading(false));
  }, [slug]);

  return (
    <div className="page-shell min-h-screen bg-bg-dark text-text-primary">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 pt-28 pb-16">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors mb-6">
          <FaArrowLeft size={12} /> Back to Blog
        </Link>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error || !blog ? (
          <div className="text-center py-20">
            <p className="text-xl text-text-muted">Post not found</p>
          </div>
        ) : (
          <article>
            {blog.coverImage && (
              <div className="glass-panel rounded-2xl overflow-hidden mb-8 aspect-video p-2">
                <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
              </div>
            )}

            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-[-0.04em] gradient-text text-glow">{blog.title}</h1>

            <div className="flex items-center gap-4 text-sm text-text-muted mb-2">
              <span className="flex items-center gap-1"><FaClock size={12} /> {blog.readTime || 1} min read</span>
              <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>

            {blog.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {blog.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">{tag}</span>
                ))}
              </div>
            )}

            <div className="prose prose-invert prose-lg max-w-none
              prose-headings:text-text-primary prose-headings:font-bold
              prose-p:text-text-secondary prose-p:leading-relaxed
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-code:text-primary-light prose-code:bg-bg-card prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
              prose-pre:bg-bg-card prose-pre:border prose-pre:border-border prose-pre:rounded-xl
              prose-img:rounded-xl prose-img:border prose-img:border-border
              prose-strong:text-text-primary
              prose-blockquote:border-primary prose-blockquote:text-text-secondary
              prose-li:text-text-secondary
              prose-hr:border-border
            ">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {blog.content}
              </ReactMarkdown>
            </div>
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
