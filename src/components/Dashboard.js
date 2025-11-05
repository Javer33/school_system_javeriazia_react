import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (!loggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Manage Admissions</h3>
          <p>12 Pending</p>
        </div>
        <div className="dashboard-card">
          <h3>Faculty Members</h3>
          <p>8 Total</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
