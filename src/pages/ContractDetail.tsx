import { useParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { 
  getAvailableTransitions, 
  STATUS_COLORS, 
  STATUS_LABELS 
} from "../utils/lifecycle";
import type { ContractStatus } from "../types/contract";

export default function ContractDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useAppContext();

  const contract = state.contracts.find((c) => c.id === id);
  const blueprint = state.blueprints.find((bp) => bp.id === contract?.blueprintId);

  if (!contract || !blueprint) {
    return (
      <div className="page-container">
        <div className="error-state">
          <h2>Contract Not Found</h2>
          <p>The requested contract could not be found.</p>
          <button 
            className="btn btn-primary" 
            onClick={() => navigate("/")}
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const isReadOnly =
    contract.status === "Locked" || contract.status === "Revoked";
  const availableTransitions = getAvailableTransitions(contract.status);

  const updateFieldValue = (fieldId: string, value: any) => {
    dispatch({
      type: "UPDATE_CONTRACT_FIELDS",
      payload: {
        contractId: contract.id,
        fieldValues: {
          ...contract.fieldValues,
          [fieldId]: value
        }
      }
    });
  };

  const updateStatus = (status: ContractStatus) => {
    if (confirm(`Are you sure you want to change status to "${status}"?`)) {
      dispatch({
        type: "UPDATE_CONTRACT_STATUS",
        payload: {
          contractId: contract.id,
          status
        }
      });
    }
  };

  const getStatusStyle = (status: ContractStatus) => {
    return `${STATUS_COLORS[status]}`;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <button 
          className="btn btn-secondary" 
          onClick={() => navigate("/")}
          style={{ marginBottom: "20px" }}
        >
          ← Back to Dashboard
        </button>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1>{contract.name}</h1>
            <p className="page-subtitle">Contract ID: {contract.id}</p>
          </div>
          <span className={`status-badge ${getStatusStyle(contract.status)}`}>
            {STATUS_LABELS[contract.status]}
          </span>
        </div>
      </div>

      <div className="two-column-layout">
        {/* Left Column - Contract Details */}
        <div className="card">
          <h3>Contract Details</h3>
          
          <div className="detail-grid">
            <div className="detail-item">
              <label>Blueprint</label>
              <p>{contract.blueprintName}</p>
            </div>
            <div className="detail-item">
              <label>Created</label>
              <p>{new Date(contract.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="detail-item">
              <label>Last Updated</label>
              <p>{new Date(contract.updatedAt).toLocaleDateString()}</p>
            </div>
            {contract.sentAt && (
              <div className="detail-item">
                <label>Sent On</label>
                <p>{new Date(contract.sentAt).toLocaleDateString()}</p>
              </div>
            )}
            {contract.signedAt && (
              <div className="detail-item">
                <label>Signed On</label>
                <p>{new Date(contract.signedAt).toLocaleDateString()}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Status Actions */}
        <div className="card">
          <h3>Contract Lifecycle</h3>
          <p>Current status: <strong>{contract.status}</strong></p>
          
          {isReadOnly && (
            <div className="alert alert-warning">
              This contract is {contract.status.toLowerCase()} and cannot be edited.
            </div>
          )}

          {availableTransitions.length > 0 ? (
            <div className="action-buttons">
              <p>Available actions:</p>
              {availableTransitions.map((nextStatus) => (
                <button
                  key={nextStatus}
                  className={`btn ${
                    nextStatus === "Revoked" ? "btn-danger" : "btn-primary"
                  }`}
                  onClick={() => updateStatus(nextStatus)}
                  style={{ marginRight: "8px", marginBottom: "8px" }}
                >
                  Mark as {nextStatus}
                </button>
              ))}
            </div>
          ) : (
            <p>No further actions available.</p>
          )}
        </div>
      </div>

      {/* Contract Form Fields */}
      <div className="card">
        <h3>Contract Form</h3>
        <p className="page-subtitle">Fill in the contract details below</p>

        <div className="contract-form">
          {blueprint.fields.map((field) => (
            <div key={field.id} className="form-group">
              <label className="label">
                {field.label}
                {field.required && <span style={{ color: "#ef4444" }}> *</span>}
              </label>
              
              {field.type === "text" && (
                <input
                  type="text"
                  className="input-field"
                  value={contract.fieldValues[field.id] || ""}
                  disabled={isReadOnly}
                  onChange={(e) => updateFieldValue(field.id, e.target.value)}
                  placeholder={field.placeholder}
                />
              )}

              {field.type === "date" && (
                <input
                  type="date"
                  className="input-field"
                  value={contract.fieldValues[field.id] || ""}
                  disabled={isReadOnly}
                  onChange={(e) => updateFieldValue(field.id, e.target.value)}
                />
              )}

              {field.type === "checkbox" && (
                <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <input
                    type="checkbox"
                    checked={contract.fieldValues[field.id] || false}
                    disabled={isReadOnly}
                    onChange={(e) => updateFieldValue(field.id, e.target.checked)}
                  />
                  <span>{field.placeholder || "I agree"}</span>
                </label>
              )}

              {field.type === "signature" && (
                <div>
                  <input
                    type="text"
                    className="input-field"
                    placeholder={field.placeholder || "Enter signature"}
                    value={contract.fieldValues[field.id] || ""}
                    disabled={isReadOnly}
                    onChange={(e) => updateFieldValue(field.id, e.target.value)}
                  />
                  {!isReadOnly && contract.fieldValues[field.id] && (
                    <div style={{ 
                      marginTop: "8px",
                      padding: "8px",
                      backgroundColor: "#f0fdf4",
                      border: "1px solid #bbf7d0",
                      borderRadius: "4px"
                    }}>
                      ✅ Signature recorded
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}