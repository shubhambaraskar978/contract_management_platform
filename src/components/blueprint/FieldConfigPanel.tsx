import { useState } from "react";
import type { Field, FieldType } from "../../types/blueprint";

interface FieldConfigPanelProps {
  field: Field;
  onSave: (field: Field) => void;
  onCancel: () => void;
}

export default function FieldConfigPanel({ field, onSave, onCancel }: FieldConfigPanelProps) {
  const [config, setConfig] = useState<Field>(field);

  const handleSave = () => {
    onSave(config);
  };

  return (
    <div className="field-config-panel">
      <h3>Configure Field</h3>
      
      <div className="form-group">
        <label className="label">Field Type</label>
        <div className="field-type-display">{field.type}</div>
      </div>

      <div className="form-group">
        <label className="label">Label *</label>
        <input
          className="input-field"
          value={config.label}
          onChange={(e) => setConfig({ ...config, label: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="label">Placeholder Text</label>
        <input
          className="input-field"
          value={config.placeholder || ""}
          onChange={(e) => setConfig({ ...config, placeholder: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="label">
          <input
            type="checkbox"
            checked={config.required || false}
            onChange={(e) => setConfig({ ...config, required: e.target.checked })}
          />
          <span style={{ marginLeft: "8px" }}>Required Field</span>
        </label>
      </div>

      <div className="form-group">
        <label className="label">Position</label>
        <div style={{ display: "flex", gap: "8px" }}>
          <div>
            <label style={{ fontSize: "12px" }}>X</label>
            <input
              type="number"
              className="input-field"
              value={config.position.x}
              onChange={(e) => setConfig({
                ...config,
                position: { ...config.position, x: parseInt(e.target.value) || 0 }
              })}
              style={{ width: "80px" }}
            />
          </div>
          <div>
            <label style={{ fontSize: "12px" }}>Y</label>
            <input
              type="number"
              className="input-field"
              value={config.position.y}
              onChange={(e) => setConfig({
                ...config,
                position: { ...config.position, y: parseInt(e.target.value) || 0 }
              })}
              style={{ width: "80px" }}
            />
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px", marginTop: "20px" }}>
        <button className="btn btn-primary" onClick={handleSave}>
          Save Changes
        </button>
        <button className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}