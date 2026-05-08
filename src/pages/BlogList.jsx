import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaClock, FaTag } from 'react-icons/fa';
import { fetchBlogs } from '../api/client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs({ published: 'true' }).then(d => setBlogs(d || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-bg-dark text-text-primary">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 pt-28 pb-16">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors mb-4">
            <FaArrowLeft size={12} /> Back to Portfolio
          </Link>
          <h1 className="text-4xl font-bold gradient-text">Blog</h1>
          <p className="text-text-secondary mt-2">Thoughts, tutorials, and learnings</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20 text-text-muted">
            <p className="text-lg">No blog posts yet.</p>
            <p className="text-sm mt-2">Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {blogs.map((blog, i) => (
              <motion.div key={blog._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Link to={`/blog/${blog.slug}`} className="block group">
                  <div className="bg-bg-card rounded-xl border border-border p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                    <div className="flex gap-6">
                      {blog.coverImage && (
                        <div className="hidden sm:block w-40 h-28 rounded-lg overflow-hidden shrink-0">
                          <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h2 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors mb-2">{blog.title}</h2>
                        <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
                          <span className="flex items-center gap-1"><FaClock size={10} /> {blog.readTime || 1} min read</span>
                          <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        {blog.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {blog.tags.slice(0, 4).map((tag, j) => (
                              <span key={j} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded font-medium">{tag}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
