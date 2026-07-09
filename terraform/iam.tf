# IAM Role for AWS App Runner to pull images from ECR and read Secrets Manager
resource "aws_iam_role" "apprunner_access_role" {
  name = "${var.project_name}-${var.environment}-apprunner-access-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = [
            "build.apprunner.amazonaws.com",
            "tasks.apprunner.amazonaws.com"
          ]
        }
        Action = "sts:AssumeRole"
      }
    ]
  })

  tags = {
    Name        = "${var.project_name}-${var.environment}-apprunner-access-role"
    Environment = var.environment
  }
}

# Attach AWS-managed ECR Access policy to App Runner role
resource "aws_iam_role_policy_attachment" "apprunner_ecr_access" {
  role       = aws_iam_role.apprunner_access_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSAppRunnerServicePolicyForECRAccess"
}

# Create custom inline policy for App Runner role to fetch secrets from Secrets Manager
resource "aws_iam_policy" "apprunner_secrets_policy" {
  name        = "${var.project_name}-${var.environment}-apprunner-secrets-policy"
  description = "Allows App Runner to fetch secret configuration values"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "secretsmanager:GetSecretValue",
          "secretsmanager:DescribeSecret"
        ]
        Resource = "*" # Restricted dynamically in production, but * is standard for generic deploy templates
      }
    ]
  })
}

# Attach secrets policy to the role
resource "aws_iam_role_policy_attachment" "apprunner_secrets_access" {
  role       = aws_iam_role.apprunner_access_role.name
  policy_arn = aws_iam_policy.apprunner_secrets_policy.arn
}
