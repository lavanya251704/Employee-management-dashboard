import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


function Login() {
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const { user, login } = useAuth();
  const navigate = useNavigate();

  
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    let newErrors = {};

    
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 700)
    );

    const success = login(email.trim(), password);

    setLoading(false);

    if (success) {
      navigate("/dashboard");
    } else {
      setApiError(
        "Incorrect email or password. Please try again."
      );
    }
  };

  return (
    <div className="login-page">

      <section className="login-art">

        <h2>PeopleDesk</h2>

        <div className="art-copy">
          <span>PEOPLE FIRST. WORK SMARTER.</span>

          <h1>
            Great teams
            <br />
            build great things.
          </h1>

          <p>
            One simple place to understand,
            support and manage your people.
          </p>
        </div>

        <div className="art-foot">
          EMPLOYEE MANAGEMENT
        </div>

      </section>

      <section className="login-panel">

        <form
          className="login-form"
          onSubmit={handleSubmit}
          noValidate
        >

          <span className="eyebrow blue">
            WELCOME BACK
          </span>

          <h2>Login to your account</h2>

          <p className="muted">
            Enter your details to access your workspace.
          </p>

         
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {errors.email && (
            <small className="field-error">
              {errors.email}
            </small>
          )}

          <label>Password</label>

          <div className="password-wrap">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

          {errors.password && (
            <small className="field-error">
              {errors.password}
            </small>
          )}

          
          {apiError && (
            <div className="error-banner">
              {apiError}
            </div>
          )}

          <button
            type="submit"
            className="primary-btn login-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        
         
         

        </form>

      </section>

    </div>
  );
}

export default Login;