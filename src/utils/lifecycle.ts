import type { ContractStatus } from "../types/contract";

export const CONTRACT_TRANSITIONS: Record<ContractStatus, ContractStatus[]> = {
  Created: ["Approved", "Revoked"],
  Approved: ["Sent"],
  Sent: ["Signed", "Revoked"],
  Signed: ["Locked"],
  Locked: [],
  Revoked: []
};

export const STATUS_LABELS: Record<ContractStatus, string> = {
  Created: "Created",
  Approved: "Approved",
  Sent: "Sent",
  Signed: "Signed",
  Locked: "Locked",
  Revoked: "Revoked"
};

export const STATUS_COLORS: Record<ContractStatus, string> = {
  Created: "status-created",
  Approved: "status-approved",
  Sent: "status-sent",
  Signed: "status-signed",
  Locked: "status-locked",
  Revoked: "status-revoked"
};

export function canTransition(from: ContractStatus, to: ContractStatus): boolean {
  return CONTRACT_TRANSITIONS[from].includes(to);
}

export function getAvailableTransitions(status: ContractStatus): ContractStatus[] {
  return CONTRACT_TRANSITIONS[status];
}