
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  Wallet,
  Plus,
  Trash2,
  PiggyBank,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";
import "../styles/Budgets.css";

function Budgets() {
  const navigate = useNavigate();

  const [budgets, setBudgets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    category: "",
    limit: "",
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  });

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // FETCH BUDGETS
  const fetchBudgets = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/budgets",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBudgets(response.data.budgets || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      } else {
        setError(
          err.response?.data?.message || "Failed to load budgets."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [token, navigate]);

  // LOAD BUDGETS
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchBudgets();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchBudgets]);

  // HANDLE FORM INPUTS
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ADD BUDGET
  const handleAddBudget = async (e) => {
    e.preventDefault();

    try {
      setError("");

      await axios.post(
        "http://localhost:5000/api/budgets",
        {
          category: formData.category,
          limit: Number(formData.limit),
          month: Number(formData.month),
          year: Number(formData.year)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setFormData({
        category: "",
        limit: "",
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear()
      });

      setShowForm(false);
      fetchBudgets();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add budget."
      );
    }
  };

  // DELETE BUDGET
  const handleDeleteBudget = async (id) => {
    if (!window.confirm("Are you sure you want to delete this budget?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/budgets/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBudgets((prev) =>
        prev.filter((budget) => budget._id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete budget."
      );
    }
  };

  // BUDGET SUMMARY
  const totalLimit = budgets.reduce(
    (sum, budget) => sum + budget.limit,
    0
  );

  const totalSpent = budgets.reduce(
    (sum, budget) => sum + budget.spent,
    0
  );

  const totalRemaining = totalLimit - totalSpent;

  const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Wallet size={28} />
          <h2>FinTrack</h2>
        </div>

        <nav className="sidebar-nav">
          <button onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>

          <button onClick={() => navigate("/transactions")}>
            Transactions
          </button>

          <button
            className="active"
            onClick={() => navigate("/budgets")}
          >
            Budgets
          </button>

          <button onClick={() => navigate("/reports")}>
            Reports
          </button>

          <button onClick={() => navigate("/profile")}>
            Profile
          </button>
        </nav>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
          }}
        >
          Logout
        </button>
      </aside>

      <main className="dashboard-main budgets-main">
        <header className="dashboard-topbar">
          <div>
            <h2>Budget Management</h2>
            <p>Plan your monthly spending wisely.</p>
          </div>
        </header>

        <section className="dashboard-welcome budgets-welcome">
          <div>
            <h1>Manage Your Budgets</h1>
            <p>
              Hello {user.fullName || "User"}, track your monthly spending.
            </p>
          </div>

          <button
            className="add-transaction-btn"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={18} />
            Add Budget
          </button>
        </section>

        {error && (
          <div className="budget-error">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {showForm && (
          <section className="transaction-form-panel">
            <h2>Create Monthly Budget</h2>

            <form onSubmit={handleAddBudget}>
              <div className="transaction-form-grid">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Food">Food</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Travel">Travel</option>
                    <option value="Bills">Bills</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Monthly Limit (₹)</label>
                  <input
                    type="number"
                    name="limit"
                    placeholder="Enter budget amount"
                    value={formData.limit}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Month</label>
                  <select
                    name="month"
                    value={formData.month}
                    onChange={handleChange}
                    required
                  >
                    {monthNames.map((month, index) => (
                      <option key={month} value={index + 1}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Year</label>
                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    min="2000"
                    required
                  />
                </div>
              </div>

              <div className="transaction-form-actions">
                <button type="submit" className="add-transaction-btn">
                  Save Budget
                </button>

                <button
                  type="button"
                  className="cancel-transaction-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="budget-summary-grid">
          <div className="budget-summary-card">
            <PiggyBank size={25} />
            <p>Total Budget</p>
            <h2>₹{totalLimit.toLocaleString("en-IN")}</h2>
          </div>

          <div className="budget-summary-card">
            <TrendingUp size={25} />
            <p>Total Spent</p>
            <h2>₹{totalSpent.toLocaleString("en-IN")}</h2>
          </div>

          <div className="budget-summary-card">
            <Wallet size={25} />
            <p>Remaining</p>
            <h2>₹{totalRemaining.toLocaleString("en-IN")}</h2>
          </div>
        </section>

        <section className="budget-list-panel">
          <h2>Your Monthly Budgets</h2>

          {loading ? (
            <p>Loading budgets...</p>
          ) : budgets.length === 0 ? (
            <p>No budgets created yet. Click Add Budget to get started.</p>
          ) : (
            <div className="budget-list">
              {budgets.map((budget) => {
                const percentage = Math.min(budget.percentage, 100);

                return (
                  <div className="budget-card" key={budget._id}>
                    <div className="budget-card-header">
                      <div>
                        <h3>{budget.category}</h3>
                        <p>
                          {monthNames[budget.month - 1]} {budget.year}
                        </p>
                      </div>

                      <button
                        className="budget-delete-btn"
                        onClick={() => handleDeleteBudget(budget._id)}
                        title="Delete budget"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="budget-amount-row">
                      <span>
                        Spent: ₹{budget.spent.toLocaleString("en-IN")}
                      </span>

                      <span>
                        Limit: ₹{budget.limit.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="budget-progress-track">
                      <div
                        className={`budget-progress-fill ${
                          budget.percentage > 100 ? "over-budget" : ""
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <div className="budget-card-footer">
                      <span>{budget.percentage}% used</span>
                      <span>
                        Remaining: ₹
                        {budget.remaining.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {budget.percentage > 100 && (
                      <p className="budget-warning">
                        You have exceeded this budget!
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Budgets;
