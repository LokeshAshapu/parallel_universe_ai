variable "aws_region" {
  description = "AWS region to deploy the infrastructure in"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name of the project"
  type        = string
  default     = "parallel-universe"
}

variable "environment" {
  description = "Target environment (e.g., dev, staging, prod)"
  type        = string
  default     = "prod"
}

variable "db_name" {
  description = "Database name for PostgreSQL"
  type        = string
  default     = "parallel_universe"
}

variable "db_username" {
  description = "Master username for RDS PostgreSQL"
  type        = string
  default     = "postgres"
}

variable "db_password" {
  description = "Master password for RDS PostgreSQL. Must be at least 8 characters."
  type        = string
  sensitive   = true
  default     = "postgrespassword" # Replace in production or override with tfvars
}

variable "nvidia_api_key" {
  description = "API key for the NVIDIA NIM API (optional if using fallback mode)"
  type        = string
  sensitive   = true
  default     = ""
}

variable "nvidia_model" {
  description = "NVIDIA Model identifier"
  type        = string
  default     = "meta/llama-3.3-70b-instruct"
}

variable "nvidia_base_url" {
  description = "Base URL for the NVIDIA NIM API"
  type        = string
  default     = "https://integrate.api.nvidia.com/v1"
}
