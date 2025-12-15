import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Hero from "../components/Hero";
import Pagination from "../components/Pagination";
import "./home.css";
import "./search.css";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const limit = 6;

  const fetchBlogs = async () => {
    const res = await api.get(`/blogs?page=${page}&limit=${limit}`);
    setBlogs(res.data.blogs);
    setPages(res.data.pages);
  };

  useEffect(() => {
    fetchBlogs();
  }, [page]);

  return (
    <>
      <Hero />

      <div className="home">
        <h2>Latest Blogs</h2>

        <div className="blog-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog._id}>
              <h3 className="blog-title">{blog.title}</h3>

              <div className="blog-meta">
                By {blog.author.name} · {blog.category}
              </div>

              <p className="blog-content">
                {blog.content.substring(0, 120)}...
              </p>

              <Link to={`/blog/${blog._id}`} className="read-more">
                Read More →
              </Link>
            </div>
          ))}
        </div>

      
        <Pagination page={page} pages={pages} setPage={setPage} />
      </div>
    </>
  );
};

export default Home;
