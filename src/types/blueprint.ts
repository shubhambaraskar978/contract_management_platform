export type FieldType = "text" | "date" | "signature" | "checkbox";

export interface Field {
  id: string;
  type: FieldType;
  label: string;
  position: { x: number; y: number };
  placeholder?: string;
  required?: boolean;
}

export interface Blueprint {
  id: string;
  name: string;
  description?: string;
  fields: Field[];
  createdAt: string;
  updatedAt: string;
}

export const FIELD_TYPE_LABELS: Record<FieldType, string> = {
  text: "Text Input",
  date: "Date Picker",
  signature: "Signature",
  checkbox: "Checkbox"
};