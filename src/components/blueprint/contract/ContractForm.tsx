import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../../context/AppContext";
import type { Contract } from "../../../types/contract";
import type { Blueprint } from "../../../types/blueprint";
import { v4 as uuidv4 } from "uuid";

export default function ContractForm() {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();

  const [contractName, setContractName] = useState("");
  const [contractDescription, setContractDescription] = useState("");
  const [selectedBlueprintId, setSelectedBlueprintId] = useState("");

  // Find selected blueprint safely
  const selectedBlueprint: Blueprint | undefined =
    state.blueprints.find((bp) => bp.id === selectedBlueprintId);

  const createContract = () => {
    if (!contractName.trim()) {
      alert("Contract name is required");
      return;
    }

    if (!selectedBlueprint) {
      alert("Please select a blueprint");
      return;
    }

    // Initialize empty values for fields
    const fieldValues: Record<string, any> = {};
    selectedBlueprint.fields.forEach((field) => {
      // Set default values based on field type
      switch (field.type) {
        case "text":
          fieldValues[field.id] = "";
          break;
        case "date":
          fieldValues[field.id] = "";
          break;
        case "checkbox":
          fieldValues[field.id] = false;
          break;
        case "signature":
          fieldValues[field.id] = "";
          break;
      }
    });

    const newContract: Contract = {
      id: `contract-${uuidv4()}`,
      name: contractName.trim(),
      description: contractDescription.trim(),
      blueprintId: selectedBlueprint.id,
      blueprintName: selectedBlueprint.name,
      status: "Created",
      fieldValues,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    dispatch({ type: "ADD_CONTRACT", payload: newContract });

    // Reset form
    setContractName("");
    setContractDescription("");
    setSelectedBlueprintId("");

    alert("Contract created successfully!");
    
    // Navigate to the new contract detail page
    navigate(`/contracts/${newContract.id}`);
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
        
        <h1>Create New Contract</h1>
        <p className="page-subtitle">Select a blueprint and fill in contract details</p>
      </div>

      <div className="two-column-layout">
        {/* Left Column - Form */}
        <div className="card">
          <h3>Contract Details</h3>
          
          <div className="form-group">
            <label className="label">Contract Name *</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., Employment Contract for John Doe"
              value={contractName}
              onChange={(e) => setContractName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="label">Description</label>
            <textarea
              className="input-field"
              placeholder="Add any additional details about this contract..."
              value={contractDescription}
              onChange={(e) => setContractDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="form-group">
            <label className="label">Select Blueprint *</label>
            <select
              className="select-field"
              value={selectedBlueprintId}
              onChange={(e) => setSelectedBlueprintId(e.target.value)}
            >
              <option value="">Choose a blueprint...</option>
              {state.blueprints.map((bp) => (
                <option key={bp.id} value={bp.id}>
                  {bp.name} ({bp.fields.length} fields)
                </option>
              ))}
            </select>
          </div>

          {/* Blueprint Preview */}
          {selectedBlueprint && (
            <div className="form-group">
              <label className="label">Blueprint Preview</label>
              <div className="blueprint-preview">
                <h4>{selectedBlueprint.name}</h4>
                {selectedBlueprint.description && (
                  <p style={{ color: "#6b7280", marginBottom: "16px" }}>
                    {selectedBlueprint.description}
                  </p>
                )}
                <div className="fields-summary">
                  <p><strong>Fields included:</strong></p>
                  <ul style={{ paddingLeft: "20px", marginTop: "8px" }}>
                    {selectedBlueprint.fields.map((field) => (
                      <li key={field.id} style={{ marginBottom: "4px" }}>
                        {field.label} <small>({field.type})</small>
                        {field.required && <span style={{ color: "#ef4444" }}> *</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="form-actions">
            <button
              className="btn btn-primary"
              onClick={createContract}
              disabled={!contractName.trim() || !selectedBlueprintId}
              style={{ marginRight: "8px" }}
            >
              Create Contract
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Right Column - Info & Help */}
        <div className="card">
          <h3>About Blueprints</h3>
          <p style={{ marginBottom: "16px" }}>
            A blueprint is a reusable template that defines the structure of your contract. 
            It includes all the fields that need to be filled out.
          </p>
          
          <div className="info-box">
            <h4>💡 Tips</h4>
            <ul style={{ paddingLeft: "20px" }}>
              <li>Choose the blueprint that best matches your contract type</li>
              <li>Required fields are marked with *</li>
              <li>You can modify field values after creation</li>
              <li>Contracts follow a specific lifecycle</li>
            </ul>
          </div>

          {state.blueprints.length === 0 && (
            <div className="alert alert-warning">
              <strong>No blueprints available!</strong>
              <p style={{ marginTop: "8px" }}>
                You need to create a blueprint first before creating contracts.
              </p>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/blueprints")}
                style={{ marginTop: "12px" }}
              >
                Create Blueprint
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}