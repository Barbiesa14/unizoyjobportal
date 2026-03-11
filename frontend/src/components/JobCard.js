
function JobCard({ job, view }) {

  return (

    <div className="job-card">

      <h3>{job.title}</h3>

      <p className="company">{job.company}</p>

      <p className="location">{job.location}</p>

      <button onClick={view}>
        View Details
      </button>

    </div>

  );
}

export default JobCard;