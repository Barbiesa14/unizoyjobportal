import { useNavigate } from "react-router-dom";

function Login(){

const navigate = useNavigate();

return(

<div className="center-page">

<div className="form-card">

<h1 style={{textAlign:"center"}}>Unizoy Job Portal</h1>

<p style={{textAlign:"center",marginBottom:"20px"}}>
Choose your role
</p>

<button onClick={()=>navigate("/auth/admin")}>
Login as Admin
</button>

<br/><br/>

<button onClick={()=>navigate("/auth/candidate")}>
Login as Candidate
</button>

</div>

</div>

)

}

export default Login;