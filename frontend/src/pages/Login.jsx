import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Logo from "../assets/images/primarylogo.png";
import { useContext } from "react";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/Firebase.js";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { getCurrentUser } = useContext(userDataContext);
  const { serverUrl } = useContext(authDataContext);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.post(
        serverUrl + "/api/auth/login",
        {
          email,
          password,
        },
        { withCredentials: true },
      );
      getCurrentUser();
      navigate("/");
      console.log(result.data);
    } catch (error) {}
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      console.log("Google User:", result.user);

      let user = result.user;
      let name = user.displayName;
      let email = user.email;

      const response = await axios.post(
        serverUrl + "/api/auth/googlelogin",
        {
          name,
          email,
        },
        {
          withCredentials: true,
        },
      );
      navigate("/");

      console.log(response.data);
    } catch (error) {
      console.log("Code:", error.code);
      console.log("Message:", error.message);
      console.log(error);
    }
  };

  return (
    <>
      <nav className="navbar navbar-light bg-white shadow-sm px-4">
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <img src={Logo} alt="Aithrix Logo" width="40" height="40" />
            <h4 className="ms-2 mb-0 fw-bold">Aithrix</h4>
          </div>

          <Link to="/signup" className="btn btn-outline-dark">
            Sign Up
          </Link>
        </div>
      </nav>

      <div
        className="d-flex flex-column justify-content-center align-items-center py-5"
        style={{
          minHeight: "calc(100vh - 70px)",
          backgroundColor: "#f8f9fa",
        }}
      >
        <div className="text-center mb-4">
          <h1 className="fw-bold">Welcome Back</h1>
          <p className="text-muted">Sign in to continue shopping on Aithrix</p>
        </div>

        <div
          className="card border-0 shadow p-4"
          style={{ width: "100%", maxWidth: "420px" }}
        >
          <button
            type="button"
            className="btn btn-outline-danger w-100 py-2 mb-3"
            onClick={handleGoogleLogin}
          >
            Continue with Google
          </button>

          <div className="d-flex align-items-center mb-3">
            <hr className="flex-grow-1" />
            <span className="mx-3 text-muted">OR</span>
            <hr className="flex-grow-1" />
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="loginEmail"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="loginEmail">Email Address</label>
            </div>

            <div className="position-relative mb-3">
              <div className="form-floating">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  id="loginPassword"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <label htmlFor="loginPassword">Password</label>
              </div>

              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  zIndex: 10,
                }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="text-end mb-3">
              <Link to="/forgot-password" className="text-decoration-none">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="btn btn-dark w-100 py-2">
              Login
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Don't have an account?
            <Link
              to="/signup"
              className="ms-1 text-decoration-none fw-semibold"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
