#!/usr/bin/env bash

# Exit immediately if a command exits with a non-zero status
set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}==================================================${NC}"
echo -e "${BLUE}   Parallel Universe AI - AWS Automated Deploy    ${NC}"
echo -e "${BLUE}==================================================${NC}"

# Check for terraform.tfvars
if [ ! -f "terraform/terraform.tfvars" ]; then
  echo -e "${RED}Error: terraform/terraform.tfvars not found!${NC}"
  echo -e "${YELLOW}Please copy terraform/terraform.tfvars.example to terraform/terraform.tfvars and fill in your variables.${NC}"
  exit 1
fi

# Ensure AWS CLI, Docker, and Terraform are installed
command -v aws >/dev/null 2>&1 || { echo -e "${RED}Error: AWS CLI is required but not installed.${NC}" >&2; exit 1; }
command -v docker >/dev/null 2>&1 || { echo -e "${RED}Error: Docker is required but not installed.${NC}" >&2; exit 1; }
command -v terraform >/dev/null 2>&1 || { echo -e "${RED}Error: Terraform is required but not installed.${NC}" >&2; exit 1; }

echo -e "${GREEN}[1/7] Initializing Terraform...${NC}"
cd terraform
terraform init

echo -e "${GREEN}[2/7] Creating ECR Repositories...${NC}"
terraform apply -target=aws_ecr_repository.backend -target=aws_ecr_repository.frontend --auto-approve

# Get ECR URLs and Region from Terraform
BACKEND_ECR=$(terraform output -raw backend_ecr_url)
FRONTEND_ECR=$(terraform output -raw frontend_ecr_url)
AWS_REGION=$(terraform state show var.aws_region | grep -o '".*"' | tr -d '"' || echo "us-east-1")
REGISTRY=$(echo "$BACKEND_ECR" | cut -d'/' -f1)

# Retrieve region dynamically from tfvars if grep failed
if [ -z "$AWS_REGION" ] || [ "$AWS_REGION" == "var.aws_region" ]; then
  # Fallback: extract region from ECR URL (e.g. 123456789012.dkr.ecr.us-east-1.amazonaws.com)
  AWS_REGION=$(echo "$REGISTRY" | cut -d'.' -f4)
fi

echo -e "${GREEN}[3/7] Logging into AWS ECR Registry ($REGISTRY) in region $AWS_REGION...${NC}"
aws ecr get-login-password --region "$AWS_REGION" | docker login --username AWS --password-stdin "$REGISTRY"

echo -e "${GREEN}[4/7] Building and Pushing Backend Docker Image...${NC}"
cd ..
docker build -t "$BACKEND_ECR:latest" -f Dockerfile.backend .
docker push "$BACKEND_ECR:latest"

echo -e "${GREEN}[5/7] Deploying Backend & Database...${NC}"
cd terraform
terraform apply -target=aws_apprunner_service.backend --auto-approve

# Get backend URL for building Next.js frontend
BACKEND_URL=$(terraform output -raw backend_url)
echo -e "${YELLOW}Backend successfully deployed at: ${BACKEND_URL}${NC}"

echo -e "${GREEN}[6/7] Building and Pushing Frontend Docker Image with Backend URL...${NC}"
cd ..
docker build -t "$FRONTEND_ECR:latest" --build-arg NEXT_PUBLIC_API_URL="$BACKEND_URL" -f Dockerfile.frontend .
docker push "$FRONTEND_ECR:latest"

echo -e "${GREEN}[7/7] Completing full Terraform Deployment...${NC}"
cd terraform
terraform apply --auto-approve

# Print final URLs
FRONTEND_URL=$(terraform output -raw frontend_url)

echo -e "${BLUE}==================================================${NC}"
echo -e "${GREEN}   Deployment Completed Successfully! 🎉          ${NC}"
echo -e "${BLUE}==================================================${NC}"
echo -e "${GREEN}Frontend Web App: ${FRONTEND_URL}${NC}"
echo -e "${GREEN}Backend API:      ${BACKEND_URL}${NC}"
echo -e "${BLUE}==================================================${NC}"
