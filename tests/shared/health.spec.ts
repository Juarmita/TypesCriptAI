import { describe, it, expect } from 'vitest';
import { checkHealth, type HealthStatus } from '../../src/shared/health';

describe('checkHealth', () => {
  it('should return ok status', () => {
    const result = checkHealth();
    
    expect(result.status).toBe('ok');
  });

  it('should return a valid timestamp', () => {
    const before = Date.now();
    const result = checkHealth();
    const after = Date.now();
    
    expect(result.timestamp).toBeGreaterThanOrEqual(before);
    expect(result.timestamp).toBeLessThanOrEqual(after);
  });

  it('should return HealthStatus type', () => {
    const result: HealthStatus = checkHealth();
    
    expect(result).toHaveProperty('status');
    expect(result).toHaveProperty('timestamp');
  });
});
