import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import type { Blueprint, Field, FieldType } from "../types/blueprint";
import { FIELD_TYPE_LABELS } from "../types/blueprint";
import { v4 as uuidv4 } from "uuid";
import FieldConfigPanel from "../components/blueprint/FieldConfigPanel";

export default function BlueprintBuilder() {
  const { dispatch } = useAppContext();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState<Field[]>([]);
  const [editingField, setEditingField] = useState<Field | null>(null);

  const addField = (type: FieldType) => {
    const newField: Field = {
      id: uuidv4(),
      type,
      label: `${FIELD_TYPE_LABELS[type]} ${fields.length + 1}`,
      position: { x: 0, y: fields.length * 60 },
      placeholder: `Enter ${type}`,
      required: false
    };
    setFields([...fields, newField]);
  };

  const updateField = (updatedField: Field) => {
    setFields(fields.map(f => f.id === updatedField.id ? updatedField : f));
    setEditingField(null);
  };

  const deleteField = (fieldId: string) => {
    setFields(fields.filter(f => f.id !== fieldId));
    if (editingField?.id === fieldId) {
      setEditingField(null);
    }
  };

  const saveBlueprint = () => {
    if (!name.trim()) {
      alert("Blueprint name is required");
      return;
    }

    const blueprint: Blueprint = {
      id: uuidv4(),
      name: name.trim(),
      description: description.trim(),
      fields,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    dispatch({ type: "ADD_BLUEPRINT", payload: blueprint });

    setName("");
    setDescription("");
    setFields([]);
    
    alert("Blueprint saved successfully!");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Create Blueprint</h1>
        <p className="page-subtitle">Design reusable contract templates with configurable fields</p>
      </div>

      <div className="two-column-layout">
        {/* Left Column - Form Builder */}
        <div className="card">
          <h3>Blueprint Details</h3>
          
          <div className="form-group">
            <label className="label">Blueprint Name *</label>
            <input
              className="input-field"
              placeholder="e.g., Employment Contract"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="label">Description</label>
            <textarea
              className="input-field"
              placeholder="Describe the purpose of this blueprint..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="form-group">
            <label className="label">Field Types</label>
            <div className="field-type-buttons">
              {Object.entries(FIELD_TYPE_LABELS).map(([type, label]) => (
                <button
                  key={type}
                  className="btn btn-secondary"
                  onClick={() => addField(type as FieldType)}
                  style={{ marginRight: "8px", marginBottom: "8px" }}
                >
                  + {label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="label">Fields ({fields.length})</label>
            {fields.length === 0 ? (
              <div className="empty-state">
                <p>No fields added yet. Click on field types above to add fields.</p>
              </div>
            ) : (
              <div className="fields-list">
                {fields.map((field) => (
                  <div key={field.id} className="field-item">
                    <div className="field-item-header">
                      <span className="field-type-badge">{field.type}</span>
                      <span className="field-label">{field.label}</span>
                    </div>
                    <div className="field-item-actions">
                      <button
                        className="btn btn-secondary"
                        onClick={() => setEditingField(field)}
                        style={{ marginRight: "4px" }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => deleteField(field.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            className="btn btn-primary"
            onClick={saveBlueprint}
            disabled={!name.trim()}
            style={{ marginTop: "20px" }}
          >
            Save Blueprint
          </button>
        </div>

        {/* Right Column - Preview/Edit */}
        <div className="card">
          {editingField ? (
            <FieldConfigPanel
              field={editingField}
              onSave={updateField}
              onCancel={() => setEditingField(null)}
            />
          ) : fields.length > 0 ? (
            <>
              <h3>Preview</h3>
              <div className="preview-container">
                {fields.map((field) => (
                  <div key={field.id} className="field-preview">
                    <label className="label">{field.label}{field.required && " *"}</label>
                    {field.type === "text" && (
                      <input
                        type="text"
                        className="input-field"
                        placeholder={field.placeholder}
                        disabled
                      />
                    )}
                    {field.type === "date" && (
                      <input
                        type="date"
                        className="input-field"
                        disabled
                      />
                    )}
                    {field.type === "checkbox" && (
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <input type="checkbox" disabled />
                        <span>{field.placeholder}</span>
                      </div>
                    )}
                    {field.type === "signature" && (
                      <div className="signature-preview">
                        <div style={{ 
                          borderBottom: "2px dashed #d1d5db", 
                          paddingBottom: "4px",
                          width: "200px"
                        }}>
                          Signature
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Preview</h3>
              <p>Add fields to see preview</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}