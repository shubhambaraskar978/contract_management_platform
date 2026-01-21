import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { 
  getAvailableTransitions, 
  STATUS_COLORS, 
  STATUS_LABELS 
} from "../utils/lifecycle";
import type { ContractStatus } from "../types/contract";

export default function Dashboard() {
  const { state, dispatch } = useAppContext();
  const [filter, setFilter] = useState<ContractStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const updateStatus = (contractId: string, newStatus: ContractStatus) => {
    if (confirm(`Are you sure you want to update status to "${newStatus}"?`)) {
      dispatch({
        type: "UPDATE_CONTRACT_STATUS",
        payload: { contractId, status: newStatus }
      });
    }
  };

  const filteredContracts = state.contracts
    .filter(contract => {
      if (filter !== "ALL" && contract.status !== filter) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          contract.name.toLowerCase().includes(query) ||
          contract.blueprintName.toLowerCase().includes(query) ||
          contract.id.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const stats = {
    total: state.contracts.length,
    created: state.contracts.filter(c => c.status === "Created").length,
    approved: state.contracts.filter(c => c.status === "Approved").length,
    sent: state.contracts.filter(c => c.status === "Sent").length,
    signed: state.contracts.filter(c => c.status === "Signed").length,
    locked: state.contracts.filter(c => c.status === "Locked").length,
    revoked: state.contracts.filter(c => c.status === "Revoked").length,
  };

  const getStatusStyle = (status: ContractStatus) => {
    return `${STATUS_COLORS[status]}`;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Contracts Dashboard</h1>
        <p className="page-subtitle">Manage and monitor all your contracts</p>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.total}</h3>
          <p>Total Contracts</p>
        </div>
        <div className="stat-card">
          <h3>{stats.created}</h3>
          <p>Created</p>
        </div>
        <div className="stat-card">
          <h3>{stats.approved}</h3>
          <p>Approved</p>
        </div>
        <div className="stat-card">
          <h3>{stats.sent}</h3>
          <p>Sent</p>
        </div>
        <div className="stat-card">
          <h3>{stats.signed}</h3>
          <p>Signed</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filter === "ALL" ? "active" : ""}`}
              onClick={() => setFilter("ALL")}
            >
              All ({stats.total})
            </button>
            <button 
              className={`filter-btn ${filter === "Created" ? "active" : ""}`}
              onClick={() => setFilter("Created")}
            >
              Pending ({stats.created})
            </button>
            <button 
              className={`filter-btn ${filter === "Approved" ? "active" : ""}`}
              onClick={() => setFilter("Approved")}
            >
              Approved ({stats.approved})
            </button>
            <button 
              className={`filter-btn ${filter === "Sent" ? "active" : ""}`}
              onClick={() => setFilter("Sent")}
            >
              Sent ({stats.sent})
            </button>
            <button 
              className={`filter-btn ${filter === "Signed" ? "active" : ""}`}
              onClick={() => setFilter("Signed")}
            >
              Signed ({stats.signed})
            </button>
          </div>
          
          <div className="search-box">
            <input
              type="text"
              placeholder="Search contracts..."
              className="input-field"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: "250px" }}
            />
          </div>
        </div>

        {/* Contracts Table */}
        {filteredContracts.length === 0 ? (
          <div className="empty-state">
            <p>No contracts found{filter !== "ALL" ? ` with status "${filter}"` : ""}</p>
            {state.contracts.length === 0 && (
              <button 
                className="btn btn-primary"
                onClick={() => navigate("/contracts/create")}
              >
                Create Your First Contract
              </button>
            )}
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Contract Name</th>
                  <th>Blueprint</th>
                  <th>Status</th>
                  <th>Created Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.map((contract) => {
                  const availableTransitions = getAvailableTransitions(contract.status);
                  return (
                    <tr key={contract.id}>
                      <td>
                        <div className="contract-name-cell">
                          <strong>{contract.name}</strong>
                          <small style={{ color: "#6b7280", fontSize: "12px" }}>
                            ID: {contract.id.slice(0, 8)}...
                          </small>
                        </div>
                      </td>
                      <td>{contract.blueprintName}</td>
                      <td>
                        <span className={`status-badge ${getStatusStyle(contract.status)}`}>
                          {STATUS_LABELS[contract.status]}
                        </span>
                      </td>
                      <td>
                        {new Date(contract.createdAt).toLocaleDateString()}
                        <br />
                        <small style={{ color: "#6b7280" }}>
                          {new Date(contract.createdAt).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </small>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn btn-secondary"
                            onClick={() => navigate(`/contracts/${contract.id}`)}
                            style={{ marginRight: "4px" }}
                          >
                            View
                          </button>
                          
                          {availableTransitions.length > 0 && (
                            <div className="dropdown">
                              <button className="btn btn-primary">
                                Actions ▼
                              </button>
                              <div className="dropdown-content">
                                {availableTransitions.map((nextStatus) => (
                                  <button
                                    key={nextStatus}
                                    className={`dropdown-item ${
                                      nextStatus === "Revoked" ? "danger" : ""
                                    }`}
                                    onClick={() => updateStatus(contract.id, nextStatus)}
                                  >
                                    Mark as {nextStatus}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3>Quick Actions</h3>
        <div className="quick-actions">
          <button 
            className="btn btn-primary"
            onClick={() => navigate("/blueprints")}
          >
            📝 Create New Blueprint
          </button>
          <button 
            className="btn btn-success"
            onClick={() => navigate("/contracts/create")}
          >
            ➕ Create New Contract
          </button>
        </div>
      </div>
    </div>
  );
}