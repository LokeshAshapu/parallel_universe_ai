# 1. AWS Secrets Manager Secret configuration
resource "aws_secretsmanager_secret" "app_secrets" {
  name                    = "${var.project_name}-${var.environment}-secrets"
  description             = "Application secrets for Parallel Universe AI"
  recovery_window_in_days = 0 # Forces immediate deletion upon terraform destroy

  tags = {
    Name        = "${var.project_name}-${var.environment}-secrets"
    Environment = var.environment
  }
}

# 2. Secret values storage
resource "aws_secretsmanager_secret_version" "app_secrets_val" {
  secret_id     = aws_secretsmanager_secret.app_secrets.id
  secret_string = jsonencode({
    DATABASE_URL    = "postgresql://${var.db_username}:${var.db_password}@${aws_db_instance.postgres.endpoint}/${var.db_name}"
    NVIDIA_API_KEY  = var.nvidia_api_key
    NVIDIA_MODEL    = var.nvidia_model
    NVIDIA_BASE_URL = var.nvidia_base_url
  })
}
