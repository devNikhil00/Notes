// src/pages/EditPaste.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditPaste = () => {
  const { id } = useParams(); // get paste id from URL
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch existing paste
  useEffect(() => {
    const fetchPaste = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/pastes/${id}`);
        setTitle(res.data.title);
        setContent(res.data.content);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching paste:", err);
        setLoading(false);
      }
    };
    fetchPaste();
  }, [id]);

  // Handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/pastes/${id}`, {
        title,
        content,
      });
      navigate(`/view/${id}`); // redirect to view page after update
    } catch (err) {
      console.error("Error updating paste:", err);
    }
  };

  if (loading) return <p>Loading paste...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Paste</h2>
      <form onSubmit={handleUpdate}>
        <div>
          <label>Title: </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: "10px" }}>
          <label>Content: </label>
          <textarea
            rows="6"
            cols="40"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" style={{ marginTop: "10px" }}>
          Update
        </button>
      </form>
    </div>
  );
};

export default EditPaste;
