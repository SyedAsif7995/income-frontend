import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/auth.css";

export default function Income() {
  const [income, setIncome] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const saveIncome = async () => {
    setError("");

    if (!income || income <= 0) {
      setError("Please enter a valid income amount");
      return;
    }

    setLoading(true);
    try {
      await api.post("/income", { monthly_income: income });
      navigate("/goals"); // go to goals after saving income
    } catch (err) {
      setError("Failed to save income. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Monthly Income</h2>

        <input
          type="number"
          placeholder="Enter income"
          value={income}
          onChange={e => setIncome(e.target.value)}
        />

        {error && <p style={{ color: "#ffdddd" }}>{error}</p>}

        <button className="auth-btn" onClick={saveIncome} disabled={loading}>
          {loading ? "Saving..." : "Save & Continue"}
        </button>
      </div>
    </div>
  );
}
