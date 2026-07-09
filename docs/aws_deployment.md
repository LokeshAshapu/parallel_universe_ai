# AWS Deployment Guide: AWS App Runner & RDS PostgreSQL

This guide provides instructions for deploying **Parallel Universe AI** to AWS in a secure, scalable, and highly available configuration.

---

## 1. AWS Architecture Overview

We utilize a modern serverless/containerized stack to reduce operational overhead:

- **Frontend**: AWS App Runner (deployed from GitHub or ECR, Next.js Node container).
- **Backend**: AWS App Runner (deployed as a Python container from ECR or GitHub, running FastAPI on Uvicorn).
- **Database**: AWS RDS PostgreSQL (Single-AZ or Multi-AZ for high availability).
- **Secrets Management**: AWS Secrets Manager (for `NVIDIA_API_KEY` and DB credentials).
- **Security**: AWS WAF (Web Application Firewall) and SSL/TLS certificates via AWS ACM (Certificate Manager).

```mermaid
graph TD
    Client[User Browser] -->|HTTPS: port 443| CloudFront[AWS CloudFront / WAF]
    CloudFront -->|Frontend Router| AppRunnerFE[AWS App Runner Next.js Frontend]
    CloudFront -->|API Router| AppRunnerBE[AWS App Runner FastAPI Backend]
    AppRunnerBE -->|Secrets| SecretsManager[AWS Secrets Manager]
    AppRunnerBE -->|SQL/Postgres| RDS[(AWS RDS PostgreSQL Database)]
```

---

## 2. Step 1: Database Setup (AWS RDS PostgreSQL)

1. Open the AWS RDS Console and click **Create Database**.
2. Choose **Standard Create** and select **PostgreSQL**.
3. Choose the **Free Tier** or **Production** template depending on your budget.
4. Set DB Instance Identifier: `parallel-universe-db`.
5. Configure Master username (e.g. `postgres`) and generate a secure password. Store these credentials in a safe place.
6. Under **Connectivity**:
   - Set **Publicly Accessible** to **No**.
   - Create a new VPC Security Group (e.g., `rds-sg`).
7. Create database. Once active, note down the Endpoint URL (e.g. `parallel-universe-db.c123456789.us-east-1.rds.amazonaws.com`).
8. Edit the `rds-sg` security group inbound rules:
   - Allow PostgreSQL (port `5432`) traffic coming *only* from the security group of your App Runner Backend (which we will configure below).

---

## 3. Step 2: Secret Management (AWS Secrets Manager)

1. Go to AWS Secrets Manager.
2. Click **Store a new secret** -> Select **Other type of secret**.
3. Add the following key-value pairs:
   - `NVIDIA_API_KEY`: `nvapi-YourNvidiaKeyHere`
   - `DATABASE_URL`: `postgresql://postgres:YourSecurePassword@parallel-universe-db.c123456789.us-east-1.rds.amazonaws.com:5432/postgres`
   - `NVIDIA_MODEL`: `meta/llama-3.3-70b-instruct`
4. Name the secret `parallel-universe-prod-secrets`.

---

## 4. Step 3: Deploy the Backend (FastAPI) on AWS App Runner

AWS App Runner can build directly from a GitHub repository or pull an image from AWS ECR. We'll use the **GitHub Connection** for continuous deployment.

1. Open the **AWS App Runner** console.
2. Click **Create Service**.
3. Source: Select **Source code repository** and connect your GitHub account.
4. Choose the repository and branch containing your backend.
5. Under **Deployment settings**, select **Automatic**.
6. Under **Configure build**:
   - Runtime: Select **Python 3** (or **Custom** with Docker).
   - *Recommended*: Select **Virtual machine image (Docker)**, configure the path to `Dockerfile.backend` (which we will write), as it ensures a consistent environment.
7. Under **Configure service**:
   - Port: `8000`
   - Add Environment Variables (referenced from Secrets Manager or configured directly):
     - `DATABASE_URL`: Secret reference to `parallel-universe-prod-secrets:DATABASE_URL`
     - `NVIDIA_API_KEY`: Secret reference to `parallel-universe-prod-secrets:NVIDIA_API_KEY`
     - `NVIDIA_MODEL`: `meta/llama-3.3-70b-instruct`
8. Under **Networking**:
   - Select **VPC Connector** to enable the backend to communicate with the RDS database securely inside the private VPC.
9. Click **Create & Deploy**. Once complete, AWS will provide a default HTTPS URL (e.g. `https://random-id.us-east-1.awsapprunner.com`). This is your backend API URL.

---

## 5. Step 4: Deploy the Frontend (Next.js) on AWS App Runner

1. Click **Create Service** in the App Runner console.
2. Select your GitHub repository and branch.
3. Under **Configure build**:
   - Choose **Docker** as the deployment format.
   - Point to `Dockerfile.frontend`.
4. Under **Configure service**:
   - Port: `3000`
   - Add Environment Variables:
     - `NEXT_PUBLIC_API_URL`: Use the HTTPS URL generated for your App Runner Backend (e.g. `https://backend-random-id.us-east-1.awsapprunner.com`).
5. Click **Create & Deploy**.

---

## 6. Step 5: Custom Domain & HTTPS

1. In the App Runner console for your Frontend service, go to the **Custom domains** tab.
2. Click **Associate domain**.
3. Enter your domain name (e.g. `paralleluniverse.ai`).
4. AWS ACM will generate DNS validation records. Add these CNAME records to your DNS registrar (e.g., GoDaddy, Route53).
5. Once DNS status propagates (usually 10–30 minutes), your custom domain will be active with SSL/HTTPS.
