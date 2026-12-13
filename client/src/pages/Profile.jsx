
import { useState } from "react";
import axios from "axios";
import {
  User,
  Mail,
  Save,
  Wallet,
  LayoutDashboard,
  Receipt,
  PiggyBank,
  BarChart3,
  LogOut
} from "lucide-react";
import { useNavigate, NavLink } from "react-router-dom";

import "../styles/Budgets.css";
import "../styles/Profile.css";
function Profile() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [fullName, setFullName] = useState(storedUser.fullName || "");
  const [email] = useState(storedUser.email || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await axios.put(
        "http://localhost:5000/api/auth/profile",
        { fullName },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updatedUser = {
        ...storedUser,
        ...response.data.user
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setFullName(updatedUser.fullName);
      setMessage("Profile updated successfully!");

    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update profile."
      );

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">

      <aside className="sidebar">
        <div className="sidebar-logo">
          <Wallet size={28} />
          <h2>FinTrack</h2>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/dashboard">
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>

          <NavLink to="/transactions">
            <Receipt size={20} /> Transactions
          </NavLink>

          <NavLink to="/budgets">
            <PiggyBank size={20} /> Budgets
          </NavLink>

          <NavLink to="/reports">
            <BarChart3 size={20} /> Reports
          </NavLink>

          <NavLink to="/profile" className="active">
            <User size={20} /> Profile
          </NavLink>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} /> Logout
        </button>
      </aside>

      <main className="dashboard-main profile-main">

        <div className="dashboard-topbar">
          <h2>My Profile</h2>
        </div>

        <section className="profile-welcome">
          <h1>Account Settings</h1>
          <p>Manage your personal information.</p>
        </section>

        <section className="profile-card">

          <div className="profile-avatar">
            <User size={45} />
          </div>

          <h2>{fullName || "Your Name"}</h2>
          <p>{email}</p>

          <form onSubmit={handleUpdate} className="profile-form">

            <div className="profile-field">
              <label>Full Name</label>

              <div className="profile-input">
                <User size={20} />

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div className="profile-field">
              <label>Email Address</label>

              <div className="profile-input">
                <Mail size={20} />

                <input
                  type="email"
                  value={email}
                  readOnly
                />
              </div>
            </div>

            {message && (
              <p className="profile-success">{message}</p>
            )}

            {error && (
              <p className="profile-error">{error}</p>
            )}

            <button
              type="submit"
              className="profile-save-btn"
              disabled={loading}
            >
              <Save size={18} />
              {loading ? "Saving..." : "Save Changes"}
            </button>

          </form>
        </section>

      </main>
    </div>
  );
}

export default Profile;
