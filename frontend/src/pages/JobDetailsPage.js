import { useNavigate } from "react-router-dom";

function JobDetails({ job }) {

const navigate = useNavigate();

if(!job){
return <h2 style={{textAlign:"center",marginTop:"50px"}}>No Job Selected</h2>
}

return(

<div className="job-details-container">

<div className="job-header">

<h1>{job.title}</h1>

<div className="job-meta">

<span className="company">{job.company}</span>

<span className="location">{job.location}</span>

</div>

<button 
className="apply-btn"
onClick={()=>navigate("/apply")}
>
Apply Now
</button>

</div>

<div className="job-description-card">

<h2>Job Description</h2>

<p>{job.description}</p>

</div>

</div>

)

}

export default JobDetails;