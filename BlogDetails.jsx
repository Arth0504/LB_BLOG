import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./blogDetails.css";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    api.get(`/blogs/${id}`)
      .then((res) => setBlog(res.data.blog))
      .catch(() => alert("Blog not found"));
  }, [id]);

  const deleteBlog = async () => {
    if (!window.confirm("Delete this blog?")) return;
    await api.delete(`/blogs/${id}`);
    navigate("/");
  };

  if (!blog) return <p>Loading...</p>;

  return (
    <div className="blog-details">
      <h2>{blog.title}</h2>

      <div className="blog-info">
        By <b>{blog.author.name}</b> · {blog.category}
      </div>

      <p className="blog-text">{blog.content}</p>

      {user && user.id === blog.author._id && (
        <div className="blog-actions">
          <button
            className="blog-btn edit-btn"
            onClick={() => navigate(`/edit/${blog._id}`)}
          >
            Edit
          </button>

          <button
            className="blog-btn delete-btn"
            onClick={deleteBlog}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogDetails;
