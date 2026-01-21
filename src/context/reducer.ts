import type { Blueprint } from "../types/blueprint";
import type { Contract, ContractStatus } from "../types/contract";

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
  blueprints: [],
  contracts: []
};

/* ---------- REDUCER ---------- */
export function appReducer(
  state: AppState,
  action: Action
): AppState {
  switch (action.type) {
    /* Add new blueprint */
    case "ADD_BLUEPRINT":
      return {
        ...state,
        blueprints: [...state.blueprints, action.payload]
      };

    /* Add new contract */
    case "ADD_CONTRACT":
      return {
        ...state,
        contracts: [...state.contracts, action.payload]
      };

    /* Update contract status (lifecycle) */
    case "UPDATE_CONTRACT_STATUS":
      return {
        ...state,
        contracts: state.contracts.map((contract) =>
          contract.id === action.payload.contractId
            ? { ...contract, status: action.payload.status }
            : contract
        )
      };

    /* Update contract field values */
    case "UPDATE_CONTRACT_FIELDS":
      return {
        ...state,
        contracts: state.contracts.map((contract) =>
          contract.id === action.payload.contractId
            ? {
                ...contract,
                fieldValues: action.payload.fieldValues
              }
            : contract
        )
      };

    default:
      return state;
  }
}
