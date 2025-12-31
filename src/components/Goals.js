import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/auth.css";

export default function Goals() {
  const [title, setTitle] = useState("");
  const [goals, setGoals] = useState([]);
  const [amounts, setAmounts] = useState({});
  const navigate = useNavigate();

  // Load all goals
  const loadGoals = async () => {
    const res = await api.get("/goals");
    setGoals(res.data);
  };

  // Add new goal
  const addGoal = async () => {
    if (!title) return;

    await api.post("/goals", {
      title,
      category: "Savings",
      target_amount: 10000,
      target_date: "2026-01-01",
    });

    setTitle("");
    loadGoals();
  };

  // ADD investment (incremental)
  const addInvestment = async (goalId) => {
    if (!amounts[goalId] || amounts[goalId] <= 0) return;

    await api.put(`/goals/${goalId}/invest`, {
      investment_amount: Number(amounts[goalId]),
    });

    setAmounts({ ...amounts, [goalId]: "" });
    loadGoals();
  };

  // EDIT investment (replace value)
  const editInvestment = async (goalId) => {
    if (amounts[goalId] < 0) return;

    await api.put(`/goals/${goalId}/invest/edit`, {
      investment_amount: Number(amounts[goalId]),
    });

    setAmounts({ ...amounts, [goalId]: "" });
    loadGoals();
  };

  // DELETE investment (reset amount to 0)
  const deleteInvestment = async (goalId) => {
    if (!window.confirm("Reset investment amount to 0?")) return;

    await api.delete(`/goals/${goalId}/invest`);
    loadGoals();
  };

  // DELETE goal completely
  const deleteGoal = async (goalId) => {
    if (!window.confirm("Are you sure you want to delete this goal?")) return;

    await api.delete(`/goals/${goalId}`);
    loadGoals();
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    loadGoals();
  }, []);

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ width: "420px" }}>
        <h2>Goals</h2>

        {/* Add Goal */}
        <input
          placeholder="New Goal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="auth-btn" onClick={addGoal}>
          Add Goal
        </button>

        <button
          className="auth-btn"
          style={{ marginTop: "10px" }}
          onClick={() => navigate("/summary")}
        >
          View Summary
        </button>

        <button
          className="auth-btn"
          style={{ marginTop: "10px" }}
          onClick={logout}
        >
          Logout
        </button>

        {/* Goals List */}
        {goals.length > 0 && (
          <div style={{ marginTop: "25px", width: "100%" }}>
            {goals.map((g) => (
              <div
                key={g.goal_id}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  padding: "12px",
                  borderRadius: "12px",
                  marginBottom: "10px",
                }}
              >
                <b style={{ color: "white" }}>{g.title}</b>

                <p style={{ color: "#fff", margin: "5px 0" }}>
                  Invested: ₹{g.investment_amount}
                </p>

                <input
                  type="number"
                  placeholder="Enter amount"
                  value={amounts[g.goal_id] ?? ""}
                  onChange={(e) =>
                    setAmounts({ ...amounts, [g.goal_id]: e.target.value })
                  }
                />

                <div style={{ display: "flex", gap: "8px", marginTop: "8px", flexWrap: "wrap" }}>
                  <button
                    className="auth-btn"
                    onClick={() => addInvestment(g.goal_id)}
                  >
                    Add
                  </button>

                  <button
                    className="auth-btn"
                    onClick={() => editInvestment(g.goal_id)}
                  >
                    Edit
                  </button>

                  <button
                    className="auth-btn"
                    style={{ background: "#ff9800", color: "white" }}
                    onClick={() => deleteInvestment(g.goal_id)}
                  >
                    Delete Investment
                  </button>

                  <button
                    className="auth-btn"
                    style={{ background: "#e53935", color: "white" }}
                    onClick={() => deleteGoal(g.goal_id)}
                  >
                    Delete Goal
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
