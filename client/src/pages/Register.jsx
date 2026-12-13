
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Wallet, Eye, EyeOff } from "lucide-react";
import "../styles/Auth.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Register user
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          fullName: formData.name,
          email: formData.email,
          password: formData.password
        }
      );

      setSuccess(response.data.message || "Registration successful!");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-wrapper">

        {/* LEFT SECTION */}
        <div className="register-left">

          <div className="register-brand">
            <Wallet size={30} />
            <span>FinTrack</span>
          </div>

          <div className="register-welcome">
            <h1>Start Your Financial Journey With Us.</h1>

            <p>
              Take control of your finances with smart
              money management. Track your income,
              manage expenses and build a better
              financial future.
            </p>
          </div>

          <div className="register-footer">
            Smart Money Management Starts Here.
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="register-right">

          <div className="register-form-container">

            <h2>Create Account</h2>

            <p className="register-description">
              Create your account to start managing your money.
            </p>

            <form
              className="register-form"
              onSubmit={handleSubmit}
              autoComplete="off"
            >

              {/* FULL NAME */}
              <div className="register-group">
                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="register-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="register-group">
                <label>Password</label>

                <div className="register-password">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength="8"
                    required
                  />

                  <button
                    type="button"
                    className="register-eye"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="register-group">
                <label>Confirm Password</label>

                <div className="register-password">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength="8"
                    required
                  />

                  <button
                    type="button"
                    className="register-eye"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* TERMS */}
              <label className="register-terms">
                <input type="checkbox" required />
                <span>I agree to the Terms and Conditions</span>
              </label>

              {/* ERROR MESSAGE */}
              {error && (
                <p style={{ color: "red", marginBottom: "12px" }}>
                  {error}
                </p>
              )}

              {/* SUCCESS MESSAGE */}
              {success && (
                <p style={{ color: "green", marginBottom: "12px" }}>
                  {success}
                </p>
              )}

              {/* REGISTER BUTTON */}
              <button
                type="submit"
                className="register-submit"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

            </form>

            {/* LOGIN LINK */}
            <p className="register-login">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;
