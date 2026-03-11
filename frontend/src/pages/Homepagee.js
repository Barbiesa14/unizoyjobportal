import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function HomePage({ role, setJob }) {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase()),
  );

  function logout() {
    navigate("/");
  }

  return (
    <div>
      <div className="navbar">
        <h2 className="logo">Unizoy Jobs</h2>

        <div className="nav-right">
          {role === "admin" && (
            <button className="add-btn" onClick={() => navigate("/post")}>
              + Add Job
            </button>
          )}

          <div className="user" onClick={() => setShowMenu(!showMenu)}>
            {role}
          </div>

          {showMenu && (
            <div className="dropdown">
              <button onClick={logout}>Logout</button>
            </div>
          )}
        </div>
      </div>

      <div className="hero">
        <h1>Find Your Dream Job</h1>

        <input
          className="search"
          placeholder="Search jobs, company, location..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="container">
        <h2>{filteredJobs.length} Jobs Available</h2>

        <div className="job-grid">
          {filteredJobs.map((job, index) => (
            <div className="job-card" key={index}>
              <h3>{job.title}</h3>

              <p className="company">{job.company}</p>

              <p className="location">{job.location}</p>

              <button
                onClick={() => {
                  setJob(job);
                  navigate("/job");
                }}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
