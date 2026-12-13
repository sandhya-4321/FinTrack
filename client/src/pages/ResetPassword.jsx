
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Wallet } from "lucide-react";
import axios from "axios";
import "../styles/Auth.css";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `http://localhost:5000/api/auth/reset-password/${token}`,
        { password }
      );

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to reset password. Please try again."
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
            <h1>Secure Your Account Again.</h1>
            <p>
              Create a new password to continue your
              financial journey with FinTrack.
            </p>
          </div>

          <div className="forgot-footer">
            Your Financial Journey Matters.
          </div>
        </div>

        <div className="forgot-right">
          <div className="forgot-form-container">

            <h2>Reset Password</h2>

            <p className="forgot-description">
              Enter your new password below.
            </p>

            <form onSubmit={handleSubmit} className="forgot-form">

              <div className="forgot-group">
                <label>New Password</label>

                <input
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength="8"
                />
              </div>

              <div className="forgot-group">
                <label>Confirm Password</label>

                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength="8"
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
                {loading ? "Updating..." : "Update Password"}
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

export default ResetPassword;
