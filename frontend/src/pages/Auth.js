import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Auth({ setRole }) {

  const { role } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  function login() {

    let valid = true;

    if (!validateEmail(email)) {
      setEmailError("Enter a valid email");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!validatePassword(password)) {
      setPasswordError("Password must be at least 6 characters");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (valid) {
      setRole(role);
      navigate("/home");
    }
  }

  return (

    <div className="center-page">

      <div className="form-card">

        <h2>{role} Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {emailError && <p className="error">{emailError}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {passwordError && <p className="error">{passwordError}</p>}

        <button onClick={login}>
          Login
        </button>

      </div>

    </div>
  );
}

export default Auth;