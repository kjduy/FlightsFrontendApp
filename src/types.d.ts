export interface User {
  username: string | null;
  isAdmin: boolean;
  isOperator: boolean;
}

export interface Destination {
  id: number;
  name: string;
}

export type FlightRequestStatus = "pending" | "reserved" | "rejected";

export interface FlightRequest {
  id: number;
  owner: string;
  destination: Destination;
  travelDate: string;
  status: FlightRequestStatus;
  createdAt: string;
  operatorNotes?: string;
}

export type Snackbar = { open: boolean; message: string; severity: "success" | "error" };

export type Form = { destinationId: string; travelDate: string };
