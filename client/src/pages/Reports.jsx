
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart as PieIcon
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { useNavigate } from "react-router-dom";
import "../styles/Budgets.css";
import "../styles/Reports.css";

function Reports() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    totalBalance: 0,
    totalTransactions: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // FETCH REPORTS
  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const [summaryResponse, transactionsResponse] =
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

      const transactionData =
        transactionsResponse.data.transactions ||
        transactionsResponse.data;

      setTransactions(
        Array.isArray(transactionData) ? transactionData : []
      );
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      } else {
        setError(
          err.response?.data?.message ||
          "Failed to load reports."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [token, navigate]);

  // LOAD REPORTS
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchReports();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchReports]);

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  // MONTHLY INCOME AND EXPENSE CHART
  const monthlyData = (() => {
    const result = [];
    const today = new Date();

    for (let i = 5; i >= 0; i--) {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - i,
        1
      );

      const month = date.getMonth();
      const year = date.getFullYear();

      let income = 0;
      let expense = 0;

      transactions.forEach((transaction) => {
        const transactionDate = new Date(transaction.date);

        if (
          transactionDate.getMonth() === month &&
          transactionDate.getFullYear() === year
        ) {
          if (transaction.type === "income") {
            income += Number(transaction.amount);
          } else if (transaction.type === "expense") {
            expense += Number(transaction.amount);
          }
        }
      });

      result.push({
        month: `${monthNames[month]} ${String(year).slice(-2)}`,
        income,
        expense
      });
    }

    return result;
  })();

  // CATEGORY-WISE EXPENSE CHART
  const categoryData = (() => {
    const categories = {};

    transactions
      .filter((transaction) => transaction.type === "expense")
      .forEach((transaction) => {
        const category = transaction.category || "Other";

        categories[category] =
          (categories[category] || 0) +
          Number(transaction.amount);
      });

    return Object.entries(categories).map(([name, value]) => ({
      name,
      value
    }));
  })();

  const colors = [
    "#2563eb",
    "#7655d9",
    "#16a34a",
    "#f59e0b",
    "#ef4444",
    "#06b6d4",
    "#ec4899",
    "#64748b"
  ];

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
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

          <button onClick={() => navigate("/budgets")}>
            Budgets
          </button>

          <button
            className="active"
            onClick={() => navigate("/reports")}
          >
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

      {/* MAIN CONTENT */}
      <main className="dashboard-main reports-main">

        <header className="dashboard-topbar">
          <div>
            <h2>Financial Reports</h2>
            <p>Understand your income and spending.</p>
          </div>
        </header>

        <section className="reports-welcome">
          <div>
            <h1>Financial Overview</h1>
            <p>
              Hello {user.fullName || "User"}, here is your
              financial summary.
            </p>
          </div>
        </section>

        {error && (
          <div className="reports-error">
            {error}
          </div>
        )}

        {loading ? (
          <p>Loading financial reports...</p>
        ) : (
          <>

            {/* SUMMARY CARDS */}
            <section className="reports-summary-grid">

              <div className="report-summary-card">
                <div className="report-icon income-icon">
                  <TrendingUp size={23} />
                </div>
                <p>Total Income</p>
                <h2>{formatCurrency(summary.totalIncome)}</h2>
              </div>

              <div className="report-summary-card">
                <div className="report-icon expense-icon">
                  <TrendingDown size={23} />
                </div>
                <p>Total Expenses</p>
                <h2>{formatCurrency(summary.totalExpenses)}</h2>
              </div>

              <div className="report-summary-card">
                <div className="report-icon balance-icon">
                  <Wallet size={23} />
                </div>
                <p>Total Balance</p>
                <h2>{formatCurrency(summary.totalBalance)}</h2>
              </div>

              <div className="report-summary-card">
                <div className="report-icon count-icon">
                  <BarChart3 size={23} />
                </div>
                <p>Total Transactions</p>
                <h2>
                  {summary.totalTransactions || transactions.length}
                </h2>
              </div>

            </section>

            {/* CHARTS */}
            <section className="reports-chart-grid">

              {/* MONTHLY BAR CHART */}
              <div className="report-chart-panel">

                <div className="report-panel-heading">
                  <div>
                    <h3>Income vs Expenses</h3>
                    <p>
                      Monthly financial comparison for the last
                      6 months
                    </p>
                  </div>

                  <BarChart3 size={22} />
                </div>

                <div className="report-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <XAxis dataKey="month" />
                      <YAxis />

                      <Tooltip
                        formatter={(value) => formatCurrency(value)}
                      />

                      <Legend />

                      <Bar
                        dataKey="income"
                        name="Income"
                        fill="#2563eb"
                        radius={[5, 5, 0, 0]}
                      />

                      <Bar
                        dataKey="expense"
                        name="Expenses"
                        fill="#ef4444"
                        radius={[5, 5, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

              </div>

              {/* EXPENSE PIE CHART */}
              <div className="report-chart-panel">

                <div className="report-panel-heading">
                  <div>
                    <h3>Expense Categories</h3>
                    <p>Breakdown of your spending</p>
                  </div>

                  <PieIcon size={22} />
                </div>

                {categoryData.length === 0 ? (
                  <p className="report-empty">
                    No expense transactions available yet.
                  </p>
                ) : (
                  <div className="report-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={90}
                          label
                        >
                          {categoryData.map((entry, index) => (
                            <Cell
                              key={entry.name}
                              fill={colors[index % colors.length]}
                            />
                          ))}
                        </Pie>

                        <Tooltip
                          formatter={(value) => formatCurrency(value)}
                        />

                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}

              </div>

            </section>

            {/* TRANSACTION TABLE */}
            <section className="report-transactions-panel">

              <h2>Transaction Summary</h2>

              {transactions.length === 0 ? (
                <p>No transactions available.</p>
              ) : (
                <div className="report-table-wrapper">

                  <table className="report-table">

                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Amount</th>
                      </tr>
                    </thead>

                    <tbody>
                      {transactions.slice(0, 10).map((transaction) => (
                        <tr key={transaction._id}>
                          <td>{transaction.title}</td>
                          <td>{transaction.category}</td>

                          <td>
                            {new Date(
                              transaction.date
                            ).toLocaleDateString("en-IN")}
                          </td>

                          <td>
                            <span
                              className={`report-type ${transaction.type}`}
                            >
                              {transaction.type}
                            </span>
                          </td>

                          <td className={transaction.type}>
                            {formatCurrency(transaction.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>

                  </table>

                </div>
              )}

            </section>

          </>
        )}

      </main>
    </div>
  );
}

export default Reports;
