
import { useState } from "react";
import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";
import axios from "axios";
import "../styles/Auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );

      setMessage(response.data.message);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-wrapper">

        <div className="forgot-left">
          <div className="forgot-brand">
            <Wallet size={30} />
            <span>FinTrack</span>
          </div>

          <div className="forgot-welcome">
            <h1>Don't Worry, We've Got You Covered.</h1>
            <p>
              Forgot your password? Enter your registered
              email address to begin the password recovery
              process.
            </p>
          </div>

          <div className="forgot-footer">
            Your Financial Journey Matters.
          </div>
        </div>

        <div className="forgot-right">
          <div className="forgot-form-container">

            <h2>Forgot Password?</h2>

            <p className="forgot-description">
              Enter your registered email address.
              We will help you reset your password.
            </p>

            <form onSubmit={handleSubmit} className="forgot-form">

              <div className="forgot-group">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {message && (
                <p style={{ color: "green", marginBottom: "15px" }}>
                  {message}
                </p>
              )}

              {error && (
                <p style={{ color: "red", marginBottom: "15px" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="forgot-submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Reset Password"}
              </button>

            </form>

            <p className="forgot-login">
              Remember your password?
              <Link to="/login"> Back to Login</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;
