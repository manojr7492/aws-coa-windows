# AWS Context Ontology Accelerator (COA) — Windows Quick Start

This repository contains the **complete** [aws/context-ontology-accelerator](https://github.com/aws/context-ontology-accelerator) codebase (Apache-2.0 License; see [LICENSE](LICENSE) and [NOTICE](NOTICE)), packaged with **all Smithy-generated artifacts prebuilt** in `smithy-generated/` so you can run it on Windows **without installing Java or Gradle**.

---

## 1. Run Locally in One Command (Windows)

### Prerequisite
- [Node.js](https://nodejs.org/) (v24 recommended, v20+ LTS works)

### Start COA
Open **PowerShell**, clone this repo, and run `start-coa.ps1` (or double-click `start-coa.bat`):

```powershell
git clone https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
cd <YOUR_REPO>
powershell -ExecutionPolicy Bypass -File .\start-coa.ps1
```

It will automatically:
1. Check Node.js and install `pnpm@10.34.5` if missing
2. Verify the prebuilt Smithy TypeScript clients exist
3. Run `pnpm install --frozen-lockfile`
4. Start the web app at **http://localhost:5173/**

`packages/web-app/public/runtime-config.json` ships with `"authority": "http://localhost/LOCAL"` so the built-in Vite dev bypass lets you open the UI shell right away without a Cognito sign-in error.

> **Optional Python workspace sync** (for running Python tests or backend code locally):
> ```powershell
> .\start-coa.ps1 -SyncPython
> ```
> (Requires [uv](https://docs.astral.sh/uv/) and Python 3.12.)

---

## 2. Deploy & Configure AWS Resources

COA's deployment scripts (`scripts/deploy-all.sh`, `scripts/fetch-runtime-config.sh`) are Bash scripts, so run them in **WSL2 (Ubuntu)** or **Git Bash** with:
- AWS CLI configured (`aws configure`)
- Docker Desktop (for container images)
- `uv` + Python 3.12 + Node.js + `pnpm`
- Java 17–24 + Maven (only if building federation connectors or regenerating `.smithy` models)

```bash
# Deploy the COA stacks to your AWS account (see external-docs/content/deploying.md)
# Note: default AWS deployment costs ~$1,600/month idle (~$900/month with SCL_AOSS_MIN_OCU=0)
./scripts/deploy-all.sh dev

# Fetch your real Cognito, API Gateway, and AgentCore outputs into runtime-config.json
./scripts/fetch-runtime-config.sh --region us-east-1 --profile default
```

Or edit `packages/web-app/public/runtime-config.json` manually:
```json
{
  "region": "us-east-1",
  "authority": "https://cognito-idp.us-east-1.amazonaws.com/<USER_POOL_ID>",
  "clientId": "<APP_CLIENT_ID>",
  "groupClaim": "groups",
  "scope": "openid email profile",
  "apiEndpoint": "https://<API_ID>.execute-api.us-east-1.amazonaws.com/prod",
  "serveRuntimeArn": "arn:aws:bedrock-agentcore:us-east-1:<ACCOUNT_ID>:runtime/<RUNTIME_ID>",
  "version": "0.4.1",
  "evaluatePanel": false
}
```

Make sure your Cognito App Client allows:
- **Callback URL:** `http://localhost:5173/authenticate/`
- **Sign-out URL:** `http://localhost:5173`

Then re-run `.\start-coa.ps1` and sign in at **http://localhost:5173/**.

To tear down AWS stacks when done:
```bash
./scripts/destroy.sh dev
```
