# AWS Automated Deployment Guide: Terraform & App Runner

This guide explains how to deploy **Parallel Universe AI** to AWS automatically using **Terraform** and containerized deployment scripts. 

---

## AWS Architecture Overview

The deployed infrastructure uses a secure, cost-optimized, and fully serverless container architecture:

- **Frontend Service**: AWS App Runner running the Next.js Node container (exposing port 3000).
- **Backend Service**: AWS App Runner running the FastAPI Python container (exposing port 8000).
- **Database**: AWS RDS PostgreSQL (db.t4g.micro) located in private VPC subnets.
- **VPC Connector**: Links the backend App Runner service to the private RDS database securely.
- **Secrets Management**: AWS Secrets Manager dynamically stores and injects database connection details and the NVIDIA API Key.
- **No NAT Gateway Cost**: External calls (like NVIDIA NIM APIs) go through App Runner's default public route, while database queries route through the VPC connector. This architecture saves approximately **$32/month** in NAT Gateway idle fees.

---

## Prerequisites

Ensure the following tools are installed and configured locally:

1. **AWS CLI** (version 2+) - [Install AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
   - Authenticate with your AWS account:
     ```bash
     aws configure
     ```
2. **Docker Desktop** - [Install Docker](https://www.docker.com/products/docker-desktop/) (must be running during deployment).
3. **Terraform** (version 1.5.0+) - [Install Terraform](https://developer.hashicorp.com/terraform/downloads).

---

## Local Deployment Steps

Follow these steps to deploy the application directly from your local terminal:

### 1. Configure Variables
Copy the example variables file and open it to update your configurations:
```bash
cp terraform/terraform.tfvars.example terraform/terraform.tfvars
```
Update the values in `terraform.tfvars`:
- `db_password`: Enter a secure password (must be at least 8 characters).
- `nvidia_api_key`: Add your NVIDIA NIM API Key (if left empty, the application will default to Mock mode).

### 2. Run the Deployment Script
The deployment script is fully automated and manages the multi-step Next.js build-time dependency injection.

#### For macOS & Linux (Bash):
Make the script executable and run it:
```bash
chmod +x deploy.sh
./deploy.sh
```

#### For Windows (PowerShell):
Run the PowerShell script:
```powershell
.\deploy.ps1
```

### How the Deployment Script Works
1. **Initializes Terraform**: Prepares AWS providers and configuration state.
2. **Deploys ECR**: Creates container registries first.
3. **Pushes Backend**: Builds and pushes the Backend image to ECR.
4. **Provisions backend & database**: Deploys the RDS PostgreSQL database and the Backend App Runner service.
5. **Injects Backend URL**: Extracts the live backend URL, then builds the Frontend Docker image baking in `NEXT_PUBLIC_API_URL`.
6. **Pushes Frontend**: Uploads the Next.js container to ECR.
7. **Finalizes Deployment**: Deploys the Frontend App Runner service and displays the final live application URLs.

---

## CI/CD Pipeline Deployment (GitHub Actions)

A GitHub Actions workflow is provided under [.github/workflows/deploy-aws.yml](file:///c:/Users/ASUS/Downloads/parallel_universe_AI/.github/workflows/deploy-aws.yml) to enable automated deployments on every push to the `main` branch.

### 1. Set Up Terraform Remote State (Recommended)
Before using CI/CD, configure a remote backend (like AWS S3) in `terraform/providers.tf` so that state is not lost between GitHub Runner invocations:
```hcl
# Inside terraform/providers.tf
terraform {
  backend "s3" {
    bucket         = "your-terraform-state-bucket-name"
    key            = "parallel-universe/terraform.tfstate"
    region         = "us-east-1"
  }
}
```

### 2. Configure GitHub Repository Secrets
Add the following secrets to your GitHub Repository (**Settings > Secrets and variables > Actions**):

| Secret Name | Description | Example / Required |
|---|---|---|
| `AWS_ACCESS_KEY_ID` | Access key for IAM deployment user | `AKIAIOSFODNN7EXAMPLE` |
| `AWS_SECRET_ACCESS_KEY` | Secret key for IAM deployment user | `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY` |
| `AWS_REGION` | Target AWS deployment region | `us-east-1` (Default) |
| `DB_PASSWORD` | PostgreSQL Database Administrator password | `AtLeast8CharsPass!` |
| `NVIDIA_API_KEY` | NVIDIA NIM API Key (Optional) | `nvapi-YourKeyHere` |

---

## Clean Up (Teardown)

To avoid incurring ongoing charges from AWS when you are done with the deployment, you can destroy all provisioned infrastructure using Terraform:

```bash
cd terraform
terraform destroy --auto-approve
```

---

## Estimated AWS Monthly Cost breakdown

| Service | Pricing Tier | Estimated Cost (Monthly) |
|---|---|---|
| **AWS RDS PostgreSQL** | db.t4g.micro (20GB Storage) | **$0.00** (Free Tier) or **~$15.00** |
| **AWS App Runner** | Backend (1 vCPU, 2GB RAM - scaling) | **~$7.00 - ~$15.00** (depending on usage) |
| **AWS App Runner** | Frontend (1 vCPU, 2GB RAM - scaling) | **~$7.00 - ~$15.00** (depending on usage) |
| **AWS ECR** | Storage (~1.5GB total with lifecycle policy) | **~$0.15** |
| **AWS Secrets Manager** | 1 Secret | **$0.40** |
| **VPC & Data Transfer** | Public IP and egress data | **~$1.00** |
| **Total Estimated Cost** | - | **~$15.55 (Free Tier)** to **~$35.00 (Standard)** |
