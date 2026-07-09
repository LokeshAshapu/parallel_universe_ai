# 1. AWS App Runner Auto Scaling Configuration
resource "aws_apprunner_auto_scaling_configuration_version" "auto_scaling" {
  auto_scaling_configuration_name = "${var.project_name}-${var.environment}-as"
  max_concurrency                 = 100
  max_size                        = 5
  min_size                        = 1

  tags = {
    Name        = "${var.project_name}-${var.environment}-as"
    Environment = var.environment
  }
}

# 2. Backend App Runner Service (FastAPI)
resource "aws_apprunner_service" "backend" {
  service_name = "${var.project_name}-backend"

  auto_scaling_configuration_arn = aws_apprunner_auto_scaling_configuration_version.auto_scaling.arn

  # 👇 PASTE THIS BLOCK RIGHT HERE:
  instance_configuration {
    instance_role_arn = aws_iam_role.apprunner_instance_role.arn
    cpu               = "1024" # 1 vCPU
    memory            = "2048" # 2 GB RAM
  }

  network_configuration {
    egress_configuration {
      egress_type       = "VPC"
      vpc_connector_arn = aws_apprunner_vpc_connector.connector.arn
    }
  }

  source_configuration {
    auto_deployments_enabled = false

    authentication_configuration {
      access_role_arn = aws_iam_role.apprunner_access_role.arn
    }

    image_repository {
      image_identifier      = "${aws_ecr_repository.backend.repository_url}:latest"
      image_repository_type = "ECR"

      image_configuration {
        port = "8000"

        # Inject secrets from AWS Secrets Manager
        runtime_environment_secrets = {
          DATABASE_URL   = "${aws_secretsmanager_secret.app_secrets.arn}:DATABASE_URL::"
          NVIDIA_API_KEY = "${aws_secretsmanager_secret.app_secrets.arn}:NVIDIA_API_KEY::"
        }

        # Non-sensitive runtime variables
        runtime_environment_variables = {
          NVIDIA_MODEL    = var.nvidia_model
          NVIDIA_BASE_URL = var.nvidia_base_url
          CORS_ORIGINS    = "[\"*\"]" # Allow all in production or restrict to Frontend URL
        }
      }
    }
  }

  tags = {
    Name        = "${var.project_name}-backend-service"
    Environment = var.environment
  }
}

# 3. Frontend App Runner Service (Next.js)
resource "aws_apprunner_service" "frontend" {
  service_name = "${var.project_name}-frontend"

  auto_scaling_configuration_arn = aws_apprunner_auto_scaling_configuration_version.auto_scaling.arn

  # Frontend doesn't need to be in the VPC since it only talks to the backend over the public internet / HTTPS
  source_configuration {
    auto_deployments_enabled = false

    authentication_configuration {
      access_role_arn = aws_iam_role.apprunner_access_role.arn
    }

    image_repository {
      image_identifier      = "${aws_ecr_repository.frontend.repository_url}:latest"
      image_repository_type = "ECR"

      image_configuration {
        port = "3000"
        
        # Inject the backend URL so frontend knows where to direct browser API requests
        runtime_environment_variables = {
          NEXT_PUBLIC_API_URL = "https://${aws_apprunner_service.backend.service_url}"
        }
      }
    }
  }

  tags = {
    Name        = "${var.project_name}-frontend-service"
    Environment = var.environment
  }
}


# =========================================================================
# 4. IAM Role for App Runner Instance (Required to pull secrets)
# =========================================================================

resource "aws_iam_role" "apprunner_instance_role" {
  name = "${var.project_name}-${var.environment}-instance-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "://amazonaws.com"
        }
      }
    ]
  })
}

resource "aws_iam_policy" "apprunner_secrets_policy" {
  name        = "${var.project_name}-${var.environment}-secrets-policy"
  description = "Allows App Runner to access runtime secrets"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "secretsmanager:GetSecretValue"
        ]
        Resource = [
          aws_secretsmanager_secret.app_secrets.arn
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "apprunner_secrets_attach" {
  role       = aws_iam_role.apprunner_instance_role.name
  policy_arn = aws_iam_policy.apprunner_secrets_policy.arn
}
