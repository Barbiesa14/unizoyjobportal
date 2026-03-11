import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ role }) {

  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logout = () => {
    navigate("/");
  };

  return (

    <div className="navbar">

      <h2 className="logo" onClick={() => navigate("/home")}>
        Unizoy Jobs
      </h2>

      <div className="nav-right">

        <div
          className="role"
          onClick={() => setOpen(!open)}
        >
          {role === "admin" ? "Admin" : "Candidate"}
        </div>

        {open && (

          <div className="dropdown">

            <button onClick={logout}>
              Logout
            </button>

          </div>

        )}

      </div>

    </div>

  );
}

export default Navbar;