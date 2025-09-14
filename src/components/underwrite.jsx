import React, { useEffect, useState } from "react";
import "./Underwrite.css";

function Underwrite() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchResults() {
      try {
        const res = await fetch("http://localhost:8000/api/underwriting-summary");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        setResults(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
  }, []);

  if (loading) return <p className="loading">Loading underwriting results...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="underwrite-container">
      <nav className="navbar">
        <div className="logo">Federato Clone</div>
        <a href="/">Home</a>
      </nav>

      <header className="hero">
        <h1>Underwriting Dashboard</h1>
        <p>Latest underwriting results from PostgreSQL (50 most recent)</p>
      </header>

      <main className="results-table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th>Policy ID</th>
              <th>Classification</th>
              <th>TIV</th>
              <th>Premium</th>
              <th>State</th>
              <th>Reasoning</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.policy_id}>
                <td>{r.policy_id}</td>
                <td className={r.classification === "SAFE" ? "safe" : "not-safe"}>
                  {r.classification}
                </td>
                <td>${r.tiv.toLocaleString()}</td>
                <td>${r.total_premium.toLocaleString()}</td>
                <td>{r.primary_risk_state}</td>
                <td className="reasoning">{r.reasoning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default Underwrite;
