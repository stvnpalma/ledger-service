import type { App } from 'aws-cdk-lib';

export function resolveStage(app: App): string {
  const raw: unknown = app.node.tryGetContext('stage');

  if (typeof raw !== 'string' || raw.trim() === '') {
    throw new Error(
      'Missing stage. Pass it with -c stage=dev (for example: npx cdk synth -c stage=dev).',
    );
  }

  return raw.trim();
}
