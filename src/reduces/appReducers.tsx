import type { Blueprint } from "../types/blueprint";
import type { Contract, ContractStatus } from "../types/contract";
import { canTransition } from "../utils/lifecycle";

/* ---------- STATE TYPE ---------- */
export interface AppState {
  blueprints: Blueprint[];
  contracts: Contract[];
}

/* ---------- ACTION TYPES ---------- */
export type Action =
  | { type: "ADD_BLUEPRINT"; payload: Blueprint }
  | { type: "ADD_CONTRACT"; payload: Contract }
  | {
      type: "UPDATE_CONTRACT_STATUS";
      payload: {
        contractId: string;
        status: ContractStatus;
      };
    }
  | {
      type: "UPDATE_CONTRACT_FIELDS";
      payload: {
        contractId: string;
        fieldValues: Record<string, any>;
      };
    };

/* ---------- INITIAL STATE ---------- */
export const initialState: AppState = {
  blueprints: [
    {
      id: "bp-1",
      name: "Employment Contract",
      description: "Standard employment agreement",
      fields: [
        { id: "f1", type: "text", label: "Employee Name", position: { x: 0, y: 0 }, required: true },
        { id: "f2", type: "date", label: "Start Date", position: { x: 0, y: 1 }, required: true },
        { id: "f3", type: "signature", label: "Employee Signature", position: { x: 0, y: 2 } },
        { id: "f4", type: "checkbox", label: "Agree to Terms", position: { x: 0, y: 3 } },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: "bp-2",
      name: "NDA Agreement",
      description: "Non-disclosure agreement",
      fields: [
        { id: "f5", type: "text", label: "Company Name", position: { x: 0, y: 0 } },
        { id: "f6", type: "text", label: "Parties Involved", position: { x: 0, y: 1 } },
        { id: "f7", type: "date", label: "Effective Date", position: { x: 0, y: 2 } },
        { id: "f8", type: "signature", label: "Signature", position: { x: 0, y: 3 } },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  contracts: [
    {
      id: "c-1",
      name: "John Doe Employment",
      blueprintId: "bp-1",
      blueprintName: "Employment Contract",
      status: "Created",
      fieldValues: { f1: "John Doe", f2: "2024-01-15", f3: "", f4: true },
      createdAt: "2024-01-10T10:00:00Z",
      updatedAt: "2024-01-10T10:00:00Z"
    },
    {
      id: "c-2",
      name: "TechCorp NDA",
      blueprintId: "bp-2",
      blueprintName: "NDA Agreement",
      status: "Signed",
      fieldValues: { f5: "TechCorp", f6: "Jane Smith, TechCorp", f7: "2024-01-01", f8: "Jane Smith" },
      createdAt: "2024-01-05T14:30:00Z",
      updatedAt: "2024-01-08T11:20:00Z",
      signedAt: "2024-01-08T11:20:00Z"
    }
  ]
};

/* ---------- REDUCER ---------- */
export function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "ADD_BLUEPRINT":
      return {
        ...state,
        blueprints: [...state.blueprints, action.payload]
      };

    case "ADD_CONTRACT":
      return {
        ...state,
        contracts: [...state.contracts, action.payload]
      };

    case "UPDATE_CONTRACT_STATUS": {
      const { contractId, status } = action.payload;
      const contract = state.contracts.find(c => c.id === contractId);
      
      if (!contract) return state;
      
      // Validate transition
      if (!canTransition(contract.status, status)) {
        console.error(`Invalid transition from ${contract.status} to ${status}`);
        return state;
      }

      const now = new Date().toISOString();
      const updateData: Partial<Contract> = { 
        status, 
        updatedAt: now 
      };

      // Set timestamps based on status
      if (status === "Sent") updateData.sentAt = now;
      if (status === "Signed") updateData.signedAt = now;
      if (status === "Locked") updateData.lockedAt = now;
      if (status === "Revoked") updateData.revokedAt = now;

      return {
        ...state,
        contracts: state.contracts.map((contract) =>
          contract.id === contractId
            ? { ...contract, ...updateData }
            : contract
        )
      };
    }

    case "UPDATE_CONTRACT_FIELDS": {
      const { contractId, fieldValues } = action.payload;
      
      return {
        ...state,
        contracts: state.contracts.map((contract) =>
          contract.id === contractId
            ? {
                ...contract,
                fieldValues: { ...contract.fieldValues, ...fieldValues },
                updatedAt: new Date().toISOString()
              }
            : contract
        )
      };
    }

    default:
      return state;
  }
}