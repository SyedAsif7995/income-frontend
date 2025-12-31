import { Link } from "react-router-dom";
import "../styles/animations.css";
import "../styles/main.css";

export default function Home() {
  const token = localStorage.getItem("token");

  return (
    <div className="page fade-in">
      <h1>Financial Planner</h1>

      {/* Show Start Planning ONLY after login */}
      {token ? (
        <Link to="/income">
          <button className="btn">Start Planning</button>
        </Link>
      ) : (
        <p style={{ marginTop: "20px", color: "white" }}>
          New user?{" "}
          <Link to="/signup" style={{ color: "#fff", fontWeight: "bold" }}>
            Signup
          </Link>{" "}
          |{" "}
          <Link to="/login" style={{ color: "#fff", fontWeight: "bold" }}>
            Login
          </Link>
        </p>
      )}
    </div>
  );
}
