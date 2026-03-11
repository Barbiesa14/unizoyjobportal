import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/LoginPage";
import Auth from "./pages/Auth";
import HomePage from "./pages/Homepagee";
import JobDetails from "./pages/JobDetailsPage";
import ApplyJob from "./pages/ApplyjobPage";
import PostJob from "./pages/PostjobPage";

function App() {

  const [role,setRole]=useState("");
  const [job,setJob]=useState(null);

  return(

  <BrowserRouter>

  <Routes>

  <Route path="/" element={<Login/>}/>

  <Route path="/auth/:role" element={<Auth setRole={setRole}/>}/>

  <Route path="/home" element={<HomePage role={role} setJob={setJob}/>}/>

  <Route path="/job" element={<JobDetails job={job}/>}/>

  <Route path="/apply" element={<ApplyJob job={job}/>}/>

  <Route path="/post" element={<PostJob/>}/>

  </Routes>

  </BrowserRouter>

  );
}

export default App;