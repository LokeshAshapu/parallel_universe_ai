# PowerShell AWS deployment script for Parallel Universe AI
$ErrorActionPreference = "Stop"

Write-Host "==================================================" -ForegroundColor Blue
Write-Host "   Parallel Universe AI - AWS Automated Deploy    " -ForegroundColor Blue
Write-Host "==================================================" -ForegroundColor Blue

# Check for terraform.tfvars
if (-not (Test-Path "terraform/terraform.tfvars")) {
    Write-Error "Error: terraform/terraform.tfvars not found!"
    Write-Host "Please copy terraform/terraform.tfvars.example to terraform/terraform.tfvars and fill in your variables." -ForegroundColor Yellow
    exit 1
}

# Ensure AWS CLI, Docker, and Terraform are installed
foreach ($cmd in @("aws", "docker", "terraform")) {
    if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
        Write-Error "Error: $cmd is required but not installed."
        exit 1
    }
}

Write-Host "[1/7] Initializing Terraform..." -ForegroundColor Green
Set-Location terraform
terraform init

Write-Host "[2/7] Creating ECR Repositories..." -ForegroundColor Green
terraform apply -target=aws_ecr_repository.backend -target=aws_ecr_repository.frontend --auto-approve

# Get ECR URLs and Region from Terraform
$backendEcr = (terraform output -raw backend_ecr_url).Trim()
$frontendEcr = (terraform output -raw frontend_ecr_url).Trim()
$registry = $backendEcr.Split("/")[0]
$awsRegion = $registry.Split(".")[3]

Write-Host "[3/7] Logging into AWS ECR Registry ($registry) in region $awsRegion..." -ForegroundColor Green
aws ecr get-login-password --region $awsRegion | docker login --username AWS --password-stdin $registry

Write-Host "[4/7] Building and Pushing Backend Docker Image..." -ForegroundColor Green
Set-Location ..
docker build -t "$backendEcr:latest" -f Dockerfile.backend .
docker push "$backendEcr:latest"

Write-Host "[5/7] Deploying Backend & Database..." -ForegroundColor Green
Set-Location terraform
terraform apply -target=aws_apprunner_service.backend --auto-approve

# Get backend URL for building Next.js frontend
$backendUrl = (terraform output -raw backend_url).Trim()
Write-Host "Backend successfully deployed at: $backendUrl" -ForegroundColor Yellow

Write-Host "[6/7] Building and Pushing Frontend Docker Image with Backend URL..." -ForegroundColor Green
Set-Location ..
docker build -t "$frontendEcr:latest" --build-arg NEXT_PUBLIC_API_URL="$backendUrl" -f Dockerfile.frontend .
docker push "$frontendEcr:latest"

Write-Host "[7/7] Completing full Terraform Deployment..." -ForegroundColor Green
Set-Location terraform
terraform apply --auto-approve

# Print final URLs
$frontendUrl = (terraform output -raw frontend_url).Trim()

Write-Host "==================================================" -ForegroundColor Blue
Write-Host "   Deployment Completed Successfully! 🎉          " -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Blue
Write-Host "Frontend Web App: $frontendUrl" -ForegroundColor Green
Write-Host "Backend API:      $backendUrl" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Blue
Set-Location ..
