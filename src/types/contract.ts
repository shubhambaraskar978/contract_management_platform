export type ContractStatus =
  | "Created"
  | "Approved"
  | "Sent"
  | "Signed"
  | "Locked"
  | "Revoked";

export interface Contract {
  id: string;
  name: string;
  description?: string;
  blueprintId: string;
  blueprintName: string;
  status: ContractStatus;
  fieldValues: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  sentAt?: string;
  signedAt?: string;
  lockedAt?: string;
  revokedAt?: string;
}