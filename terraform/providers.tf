terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # For GitHub Actions or team usage, uncomment and configure this S3 Backend
  # backend "s3" {
  #   bucket         = "your-terraform-state-bucket"
  #   key            = "parallel-universe/terraform.tfstate"
  #   region         = "us-east-1"
  #   dynamodb_table = "your-terraform-lock-table" # Optional state locking
  # }
}

provider "aws" {
  region = var.aws_region
}
