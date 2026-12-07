export const APP_NAME = "vitalogo";

export interface HealthResponse {
  status: "ok";
  service: string;
  timestamp: string;
}
