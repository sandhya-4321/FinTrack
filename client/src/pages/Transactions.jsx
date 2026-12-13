
import { useEffect, useState, useCallback } from "react";
import axios from "axios";

import {
  Wallet,
  LayoutDashboard,
  Receipt,
  PiggyBank,
  ChartNoAxesCombined,
  User,
  LogOut,
  Plus,
  Trash2,
  TrendingUp,
  TrendingDown,
  Search
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";
import "../styles/Transactions.css";

function Transactions() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "income",
    category: "",
    date: new Date().toISOString().split("T")[0],
    description: ""
  });

  // FETCH TRANSACTIONS
  const fetchTransactions = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.get(
        "http://localhost:5000/api/transactions",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTransactions(
        Array.isArray(response.data)
          ? response.data
          : response.data.transactions || []
      );

      setError("");
    } catch (err) {
      console.error(err);

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      } else {
        setError("Unable to load transactions.");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // LOAD TRANSACTIONS
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTransactions();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchTransactions]);

  // HANDLE FORM INPUTS
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ADD TRANSACTION
  const handleAddTransaction = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/transactions",
        {
          ...formData,
          amount: Number(formData.amount)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setFormData({
        title: "",
        amount: "",
        type: "income",
        category: "",
        date: new Date().toISOString().split("T")[0],
        description: ""
      });

      setShowForm(false);
      setLoading(true);

      await fetchTransactions();

      alert("Transaction added successfully!");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to add transaction."
      );
    }
  };

  // DELETE TRANSACTION
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/transactions/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTransactions((previous) =>
        previous.filter((transaction) => transaction._id !== id)
      );

      alert("Transaction deleted successfully!");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to delete transaction."
      );
    }
  };

  // FORMAT CURRENCY
  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  // SEARCH AND FILTER
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = (transaction.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || transaction.type === filter;

    return matchesSearch && matchesFilter;
  });

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">

        <div className="dashboard-logo">
          <Wallet size={30} />
          <h2>FinTrack</h2>
        </div>

        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-nav">

          <button
            className="sidebar-link"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button className="sidebar-link active">
            <Receipt size={20} />
            Transactions
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/budgets")}
          >
            <PiggyBank size={20} />
            Budgets
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/reports")}
          >
            <ChartNoAxesCombined size={20} />
            Reports
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/profile")}
          >
            <User size={20} />
            Profile
          </button>

        </nav>

        <div className="sidebar-bottom">
          <button className="sidebar-link" onClick={handleLogout}>
            <LogOut size={20} />
            Logout
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main transactions-main">

        <header className="dashboard-topbar">
          <div>
            <h2>Transactions</h2>
            <p>Manage your income and expenses.</p>
          </div>
        </header>

        {/* PAGE HEADING */}
        <section className="transactions-welcome">
          <div>
            <h1>My Transactions</h1>
            <p>Track and manage all your financial activities.</p>
          </div>

          <button
            className="add-transaction-btn"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={18} />
            Add Transaction
          </button>
        </section>

        {/* ADD TRANSACTION FORM */}
        {showForm && (
          <div className="transaction-form-panel">
            <h3>Add New Transaction</h3>

            <form onSubmit={handleAddTransaction}>

              <div className="transaction-form-grid">

                <div className="form-group">
                  <label>Transaction Title</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Amount (₹)</label>
                  <input
                    type="number"
                    name="amount"
                    placeholder="Enter amount"
                    value={formData.amount}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Transaction Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    name="category"
                    placeholder="Example: Salary, Shopping"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <input
                    type="text"
                    name="description"
                    placeholder="Optional description"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="transaction-form-actions">
                <button type="submit" className="add-transaction-btn">
                  Save Transaction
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
          </div>
        )}

        {/* SEARCH AND FILTER */}
        <section className="transaction-toolbar">

          <div className="transaction-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="transaction-filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Transactions</option>
            <option value="income">Income Only</option>
            <option value="expense">Expenses Only</option>
          </select>

        </section>

        {/* TRANSACTION TABLE */}
        <section className="transactions-table-panel">

          <div className="transactions-table-heading">
            <div>
              <h3>Transaction History</h3>
              <p>{filteredTransactions.length} transactions found</p>
            </div>
          </div>

          {loading ? (
            <p className="transaction-message">Loading transactions...</p>
          ) : error ? (
            <p className="transaction-error">{error}</p>
          ) : filteredTransactions.length === 0 ? (
            <p className="transaction-message">No transactions found.</p>
          ) : (
            <div className="transactions-table-wrapper">

              <table className="transactions-table">

                <thead>
                  <tr>
                    <th>Transaction</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransactions.map((transaction) => (
                    <tr key={transaction._id}>

                      <td>
                        <div className="transaction-title-cell">
                          <span
                            className={`transaction-symbol ${transaction.type}`}
                          >
                            {transaction.type === "income" ? (
                              <TrendingUp size={18} />
                            ) : (
                              <TrendingDown size={18} />
                            )}
                          </span>

                          <div>
                            <strong>{transaction.title}</strong>
                            <small>{transaction.description}</small>
                          </div>
                        </div>
                      </td>

                      <td>{transaction.category}</td>

                      <td>
                        {new Date(transaction.date).toLocaleDateString("en-IN")}
                      </td>

                      <td>
                        <span className={`transaction-type ${transaction.type}`}>
                          {transaction.type}
                        </span>
                      </td>

                      <td className={`transaction-amount ${transaction.type}`}>
                        {transaction.type === "income" ? "+" : "-"}
                        {formatCurrency(transaction.amount)}
                      </td>

                      <td>
                        <button
                          className="delete-transaction-btn"
                          title="Delete transaction"
                          onClick={() => handleDelete(transaction._id)}
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default Transactions;
