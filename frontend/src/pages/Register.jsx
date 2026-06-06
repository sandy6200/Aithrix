import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Logo from "../assets/images/primarylogo.png";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/Firebase";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  let { serverUrl } = useContext(authDataContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { userData, getCurrentUser } = useContext(userDataContext);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(
        serverUrl + "/api/auth/register",
        {
          name,
          email,
          password,
        },
        { withCredentials: true },
      );
      navigate("/");

      console.log(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleGoogleSignup = async () => {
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
      getCurrentUser();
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

          <Link to="/login" className="btn btn-outline-dark">
            Login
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
          <h1 className="fw-bold">Create Account</h1>
          <p className="text-muted">
            Join Aithrix and discover smarter shopping
          </p>
        </div>

        <div
          className="card border-0 shadow p-4"
          style={{ width: "100%", maxWidth: "420px" }}
        >
          <button
            type="button"
            className="btn btn-outline-danger w-100 py-2 mb-3"
            onClick={handleGoogleSignup}
          >
            Continue with Google
          </button>

          <div className="d-flex align-items-center mb-3">
            <hr className="flex-grow-1" />
            <span className="mx-3 text-muted">OR</span>
            <hr className="flex-grow-1" />
          </div>

          <form onSubmit={handleSignup}>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="registerName"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label htmlFor="registerUsername">Name</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="registerEmail"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="registerEmail">Email Address</label>
            </div>

            <div className="position-relative mb-4">
              <div className="form-floating">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  id="registerPassword"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <label htmlFor="registerPassword">Password</label>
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

            <button type="submit" className="btn btn-dark w-100 py-2">
              Create Account
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Already have an account?
            <Link to="/login" className="ms-1 text-decoration-none fw-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;
