import { App } from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { LedgerStack } from '../../../lib/ledger-stack';

describe('LedgerStack', () => {
  it('synthesizes with the given stage', () => {
    const app = new App();
    const stack = new LedgerStack(app, 'LedgerService-dev', { stage: 'dev' });
    const template = Template.fromStack(stack);

    expect(stack.stackName).toBe('LedgerService-dev');
    expect(template.toJSON()).not.toHaveProperty('Resources');
  });
});
