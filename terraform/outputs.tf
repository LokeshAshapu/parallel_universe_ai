output "backend_ecr_url" {
  description = "ECR Repository URL for Backend"
  value       = aws_ecr_repository.backend.repository_url
}

output "frontend_ecr_url" {
  description = "ECR Repository URL for Frontend"
  value       = aws_ecr_repository.frontend.repository_url
}

output "backend_url" {
  description = "Public URL of the backend service"
  value       = "https://${aws_apprunner_service.backend.service_url}"
}

output "frontend_url" {
  description = "Public URL of the frontend service"
  value       = "https://${aws_apprunner_service.frontend.service_url}"
}

output "rds_endpoint" {
  description = "RDS PostgreSQL Database connection endpoint"
  value       = aws_db_instance.postgres.endpoint
}

output "secrets_manager_arn" {
  description = "ARN of the Secrets Manager secret"
  value       = aws_secretsmanager_secret.app_secrets.arn
}
