import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./blogForm.css";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    api.get(`/blogs/${id}`).then((res) => {
      setTitle(res.data.blog.title);
      setContent(res.data.blog.content);
      setCategory(res.data.blog.category);
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await api.put(`/blogs/${id}`, { title, content, category });
    navigate(`/blog/${id}`);
  };

  return (
    <div className="blog-form-container">
      <div className="blog-form-card">
        <h2>Edit Blog</h2>

        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button className="publish-btn">Update</button>
        </form>
      </div>
    </div>
  );
};

export default EditBlog;
