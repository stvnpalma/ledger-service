# ledger-service

A double-entry ledger API. Accounts are created and read, and transfers move money between accounts as a balanced debit and credit written in a single database transaction. Balances are always derived from entries, never edited directly.

## Highlights (planned for the MVP)

- Double-entry bookkeeping on Postgres with database-level constraints
- Idempotency keys, so a retried transfer is never applied twice
- Overdraft prevention that holds under concurrent transfers (row locking)
- Infrastructure as code with AWS CDK

## Tech stack

TypeScript, AWS Lambda (Node.js 22), API Gateway, Aurora Serverless v2 (PostgreSQL) via the RDS Data API, AWS CDK, Jest, GitHub Actions.

## Status

Sprint 1 in progress: project setup, infrastructure, accounts and transfers.

## Getting started

Requires Node.js 22.

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run synth   # synthesizes the dev stage
```

The stage is required for every CDK command, for example `npx cdk synth -c stage=dev`.

## Project structure
bin/ CDK app entry point
lib/ CDK stacks and constructs
src/handlers/ Lambda handlers, one per file
src/lib/ Shared logic (validation, clients, logging, types)
migrations/ SQL migrations
test/unit/ Unit tests, mirroring src/ and lib/
test/integration/ Integration tests against the deployed dev stageEOF
npm run format >/dev/null && npm run format:check
