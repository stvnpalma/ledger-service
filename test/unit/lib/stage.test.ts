import { App } from 'aws-cdk-lib';
import { resolveStage } from '../../../lib/stage';

describe('resolveStage', () => {
  it('returns the trimmed stage when context stage is a non-empty string', () => {
    const app = new App({ context: { stage: '  dev  ' } });

    expect(resolveStage(app)).toBe('dev');
  });

  it('throws with remediation guidance when stage context is missing', () => {
    const app = new App();

    expect(() => resolveStage(app)).toThrow(/-c stage=/);
  });

  it('throws with remediation guidance when stage context is blank', () => {
    const blankApp = new App({ context: { stage: '   ' } });

    expect(() => resolveStage(blankApp)).toThrow(/-c stage=/);
  });

  it('throws with remediation guidance when stage context is not a string', () => {
    const numberApp = new App({ context: { stage: 123 } });

    expect(() => resolveStage(numberApp)).toThrow(/-c stage=/);
  });
});
