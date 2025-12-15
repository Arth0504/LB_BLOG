import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./blogForm.css";

const CreateBlog = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/blogs", { title, content, category });
    navigate("/");
  };

  return (
    <div className="blog-form-container">
      <div className="blog-form-card">
        <h2>Create Blog</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Blog title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <textarea
            placeholder="Write your blog content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button className="publish-btn">Publish</button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
