
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Wallet, Eye, EyeOff } from "lucide-react";
import "../styles/Auth.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Login Function
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      navigate("/dashboard");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-wrapper">

        <div className="login-left">
          <div className="brand">
            <Wallet size={30} />
            <span>FinTrack</span>
          </div>

          <div className="welcome-content">
            <h1>Take Control of Your Money.</h1>
            <p>
              Your personal finance companion.
              Track your income, manage expenses
              and achieve your financial goals.
            </p>
          </div>

          <div className="welcome-footer">
            <p>Smart Money Management Starts Here.</p>
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-container">

            <h2>Welcome Back!</h2>

            <p className="login-description">
              Login to your account
            </p>

            <form
              className="login-form"
              onSubmit={handleLogin}
              autoComplete="off"
            >

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="login-email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>

                <div className="password-field">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="login-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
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

              <div className="login-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember Me</span>
                </label>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>
              </div>

              {error && (
                <p style={{ color: "red", marginBottom: "12px" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>

            <p className="signup-text">
              Don't have an account?
              <Link to="/register"> Sign Up</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
