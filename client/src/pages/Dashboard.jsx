
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  LayoutDashboard,
  Receipt,
  PiggyBank,
  ChartNoAxesCombined,
  User,
  LogOut,
  Plus,
  Bell,
  Search
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [summary, setSummary] = useState({
    totalBalance: 0,
    totalIncome: 0,
    totalExpenses: 0,
    totalTransactions: 0
  });

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        const [summaryResponse, transactionResponse] =
          await Promise.all([
            axios.get(
              "http://localhost:5000/api/transactions/summary",
              config
            ),
            axios.get(
              "http://localhost:5000/api/transactions",
              config
            )
          ]);

        setSummary(summaryResponse.data);

        const transactionData = Array.isArray(transactionResponse.data)
          ? transactionResponse.data
          : transactionResponse.data.transactions || [];

        setTransactions(transactionData);
      } catch (err) {
        console.error("Dashboard data error:", err);

        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        } else {
          setError("Unable to load dashboard data. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  const formatCurrency = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  // Create chart data from the latest six months of transactions.
  const chartData = Array.from({ length: 6 }, (_, index) => {
    const currentDate = new Date();
    currentDate.setDate(1);
    currentDate.setMonth(currentDate.getMonth() - (5 - index));

    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();

    const monthlyTransactions = transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);

      return (
        transactionDate.getMonth() === month &&
        transactionDate.getFullYear() === year
      );
    });

    return {
      month: currentDate.toLocaleString("en-IN", {
        month: "short"
      }),
      income: monthlyTransactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + Number(item.amount), 0),
      expenses: monthlyTransactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + Number(item.amount), 0)
    };
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const recentTransactions = transactions.slice(0, 4);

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

          <button className="sidebar-link active">
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/transactions")}
          >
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
      <main className="dashboard-main">

        {/* TOPBAR */}
        <header className="dashboard-topbar">

          <div>
            <h2>Dashboard</h2>
            <p>Manage your finances in one place.</p>
          </div>

          <div className="dashboard-top-actions">
            <button className="top-icon">
              <Search size={20} />
            </button>

            <button className="top-icon">
              <Bell size={20} />
            </button>

            <div className="dashboard-avatar">
              {user.fullName
                ? user.fullName.charAt(0).toUpperCase()
                : "K"}
            </div>
          </div>

        </header>

        {/* WELCOME */}
        <section className="dashboard-welcome">
          <div>
            <h1>
              Welcome back{user.fullName ? `, ${user.fullName}` : ""}!
            </h1>
            <p>Here's your financial overview for this month.</p>
          </div>

          <button
            className="add-transaction-btn"
            onClick={() => navigate("/transactions")}
          >
            <Plus size={18} />
            Add Transaction
          </button>
        </section>

        {loading ? (
          <p>Loading dashboard data...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            {/* SUMMARY CARDS */}
            <section className="dashboard-cards">

              <div className="summary-card">
                <div className="summary-top">
                  <span>Total Balance</span>
                  <div className="summary-icon blue">
                    <Wallet size={22} />
                  </div>
                </div>

                <h2>{formatCurrency(summary.totalBalance)}</h2>

                <p className="summary-note">
                  <TrendingUp size={16} />
                  Your available balance
                </p>
              </div>

              <div className="summary-card">
                <div className="summary-top">
                  <span>Total Income</span>
                  <div className="summary-icon green">
                    <TrendingUp size={22} />
                  </div>
                </div>

                <h2>{formatCurrency(summary.totalIncome)}</h2>

                <p className="summary-note positive">
                  <ArrowUpRight size={16} />
                  Total income
                </p>
              </div>

              <div className="summary-card">
                <div className="summary-top">
                  <span>Total Expenses</span>
                  <div className="summary-icon red">
                    <TrendingDown size={22} />
                  </div>
                </div>

                <h2>{formatCurrency(summary.totalExpenses)}</h2>

                <p className="summary-note negative">
                  <ArrowDownRight size={16} />
                  Total expenses
                </p>
              </div>

            </section>

            {/* CHART AND TRANSACTIONS */}
            <section className="dashboard-content-grid">

              <div className="dashboard-panel chart-panel">

                <div className="panel-heading">
                  <div>
                    <h3>Financial Overview</h3>
                    <p>Income vs Expenses - Last 6 Months</p>
                  </div>
                </div>

                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={280}>
                    <AreaChart data={chartData}>

                      <defs>
                        <linearGradient
                          id="incomeColor"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#2563eb"
                            stopOpacity={0.25}
                          />
                          <stop
                            offset="95%"
                            stopColor="#2563eb"
                            stopOpacity={0}
                          />
                        </linearGradient>

                        <linearGradient
                          id="expenseColor"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#f97316"
                            stopOpacity={0.2}
                          />
                          <stop
                            offset="95%"
                            stopColor="#f97316"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>

                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />

                      <Area
                        type="monotone"
                        dataKey="income"
                        stroke="#2563eb"
                        fill="url(#incomeColor)"
                        strokeWidth={2}
                      />

                      <Area
                        type="monotone"
                        dataKey="expenses"
                        stroke="#f97316"
                        fill="url(#expenseColor)"
                        strokeWidth={2}
                      />

                    </AreaChart>
                  </ResponsiveContainer>
                </div>

              </div>

              {/* RECENT TRANSACTIONS */}
              <div className="dashboard-panel recent-panel">

                <div className="panel-heading">
                  <div>
                    <h3>Recent Transactions</h3>
                    <p>Your latest activities</p>
                  </div>
                </div>

                <div className="transaction-list">

                  {recentTransactions.length === 0 ? (
                    <p>No transactions found.</p>
                  ) : (
                    recentTransactions.map((transaction) => (
                      <div
                        className="transaction-item"
                        key={transaction._id}
                      >

                        <div
                          className={`transaction-symbol ${transaction.type}`}
                        >
                          {transaction.type === "income" ? (
                            <TrendingUp size={19} />
                          ) : (
                            <TrendingDown size={19} />
                          )}
                        </div>

                        <div className="transaction-info">
                          <h4>{transaction.title}</h4>
                          <p>
                            {transaction.category} •{" "}
                            {new Date(transaction.date).toLocaleDateString(
                              "en-IN"
                            )}
                          </p>
                        </div>

                        <strong className={transaction.type}>
                          {transaction.type === "income" ? "+" : "-"}{" "}
                          {formatCurrency(transaction.amount)}
                        </strong>

                      </div>
                    ))
                  )}

                </div>

                <button
                  className="view-all-btn"
                  onClick={() => navigate("/transactions")}
                >
                  View All Transactions
                </button>

              </div>

            </section>
          </>
        )}

      </main>

    </div>
  );
}

export default Dashboard;
