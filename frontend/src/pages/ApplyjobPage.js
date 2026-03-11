import { useState } from "react";

function ApplyJob({ job }) {

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [resume,setResume]=useState("");

const [error,setError]=useState("");
const [success,setSuccess]=useState("");

function submitApplication(){

if(!name || !email || !resume){
setError("All fields are required");
return;
}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
setError("Enter valid email");
return;
}

setError("");
setSuccess("Application Submitted Successfully");

setName("");
setEmail("");
setResume("");

}

return(

<div className="center-page">

<div className="form-card apply-card">

<h2>Apply for {job?.title}</h2>

<p className="apply-subtext">
Submit your details to apply for this position
</p>

<input
placeholder="Full Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email Address"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Resume Link (Google Drive / Portfolio)"
value={resume}
onChange={(e)=>setResume(e.target.value)}
/>

{error && <p className="error">{error}</p>}
{success && <p className="success">{success}</p>}

<button onClick={submitApplication}>
Submit Application
</button>

</div>

</div>

)

}

export default ApplyJob;