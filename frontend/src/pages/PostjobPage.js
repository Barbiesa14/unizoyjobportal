import { useState } from "react";

function PostJob() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function postJob() {
    if (!title || !company || !location || !description) {
      setError("All fields are required");
      return;
    }

    fetch("http://localhost:5000/jobs", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        title,
        company,
        location,
        description,
      }),
    });

    setSuccess("Job Posted Successfully");
    setError("");

    setTitle("");
    setCompany("");
    setLocation("");
    setDescription("");
  }

  return (
    <div className="center-page">
      <div className="form-card">
        <h2>Post Job</h2>

        <input
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <textarea
          placeholder="Job Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        {error && <p className="error">{error}</p>}

        {success && <p className="success">{success}</p>}

        <button onClick={postJob}>Post Job</button>
      </div>
    </div>
  );
}

export default PostJob;
