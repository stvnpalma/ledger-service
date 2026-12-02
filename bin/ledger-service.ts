import { App } from 'aws-cdk-lib';
import { LedgerStack } from '../lib/ledger-stack';
import { resolveStage } from '../lib/stage';

const app = new App();
const stage = resolveStage(app);

new LedgerStack(app, `LedgerService-${stage}`, { stage });
