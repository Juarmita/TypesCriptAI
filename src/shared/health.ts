export interface HealthStatus {
  status: 'ok';
  timestamp: number;
}

export function checkHealth(): HealthStatus {
  return {
    status: 'ok',
    timestamp: Date.now()
  };
}
