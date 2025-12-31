import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/auth.css";

export default function Summary() {
  const [summary, setSummary] = useState({
    income: 0,
    totalInvestment: 0,
    savings: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    api.get("/summary").then((res) => setSummary(res.data));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Financial Summary</h2>

        <p>Income: ₹{summary.income}</p>
        <p>Investment: ₹{summary.totalInvestment}</p>
        <p><b>Savings: ₹{summary.savings}</b></p>

        {/* Back Button */}
        <button
          className="auth-btn"
          style={{ marginTop: "15px" }}
          onClick={() => navigate("/goals")}
        >
          ← Back to Goals
        </button>

        {/* Logout Button */}
        <button
          className="auth-btn"
          style={{ marginTop: "10px" }}
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
