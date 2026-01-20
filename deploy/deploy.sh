#!/bin/bash
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Ayteuir Frontend - AWS Deployment    ${NC}"
echo -e "${GREEN}========================================${NC}"

# Check prerequisites
if ! command -v aws &> /dev/null; then
    echo -e "${RED}Error: AWS CLI is not installed${NC}"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: npm is not installed${NC}"
    exit 1
fi

# Configuration
STACK_NAME=${STACK_NAME:-"ayteuir-frontend"}
AWS_REGION=${AWS_REGION:-"us-east-1"}
DOMAIN_NAME=${DOMAIN_NAME:-""}
ACM_CERT_ARN=${ACM_CERT_ARN:-""}

# Get script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_DIR="$( cd "$SCRIPT_DIR/.." && pwd )"

cd "$PROJECT_DIR"

# Step 1: Build the frontend
echo -e "\n${YELLOW}Step 1: Building frontend...${NC}"
npm run build

# Step 2: Deploy/Update CloudFormation stack
echo -e "\n${YELLOW}Step 2: Deploying CloudFormation stack...${NC}"

PARAMS="ParameterKey=DomainName,ParameterValue=$DOMAIN_NAME"
if [ -n "$ACM_CERT_ARN" ]; then
    PARAMS="$PARAMS ParameterKey=AcmCertificateArn,ParameterValue=$ACM_CERT_ARN"
fi

# Check if stack exists
if aws cloudformation describe-stacks --stack-name "$STACK_NAME" --region "$AWS_REGION" &> /dev/null; then
    echo "Updating existing stack..."
    aws cloudformation update-stack \
        --stack-name "$STACK_NAME" \
        --template-body file://"$SCRIPT_DIR/cloudformation.yaml" \
        --parameters $PARAMS \
        --capabilities CAPABILITY_IAM \
        --region "$AWS_REGION" 2>/dev/null || echo "No updates needed"

    echo "Waiting for stack update..."
    aws cloudformation wait stack-update-complete --stack-name "$STACK_NAME" --region "$AWS_REGION" 2>/dev/null || true
else
    echo "Creating new stack..."
    aws cloudformation create-stack \
        --stack-name "$STACK_NAME" \
        --template-body file://"$SCRIPT_DIR/cloudformation.yaml" \
        --parameters $PARAMS \
        --capabilities CAPABILITY_IAM \
        --region "$AWS_REGION"

    echo "Waiting for stack creation (this may take a few minutes)..."
    aws cloudformation wait stack-create-complete --stack-name "$STACK_NAME" --region "$AWS_REGION"
fi

# Step 3: Get stack outputs
echo -e "\n${YELLOW}Step 3: Getting deployment info...${NC}"
BUCKET_NAME=$(aws cloudformation describe-stacks --stack-name "$STACK_NAME" --region "$AWS_REGION" \
    --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" --output text)
DISTRIBUTION_ID=$(aws cloudformation describe-stacks --stack-name "$STACK_NAME" --region "$AWS_REGION" \
    --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDistributionId'].OutputValue" --output text)
WEBSITE_URL=$(aws cloudformation describe-stacks --stack-name "$STACK_NAME" --region "$AWS_REGION" \
    --query "Stacks[0].Outputs[?OutputKey=='WebsiteURL'].OutputValue" --output text)

# Step 4: Sync build files to S3
echo -e "\n${YELLOW}Step 4: Uploading files to S3...${NC}"
aws s3 sync out/ "s3://$BUCKET_NAME/" --delete --region "$AWS_REGION"

# Step 5: Invalidate CloudFront cache
echo -e "\n${YELLOW}Step 5: Invalidating CloudFront cache...${NC}"
aws cloudfront create-invalidation \
    --distribution-id "$DISTRIBUTION_ID" \
    --paths "/*" \
    --region "$AWS_REGION" > /dev/null

# Done!
echo -e "\n${GREEN}========================================${NC}"
echo -e "${GREEN}  Deployment Complete!                  ${NC}"
echo -e "${GREEN}========================================${NC}"
echo -e "\nBucket: ${YELLOW}$BUCKET_NAME${NC}"
echo -e "CloudFront Distribution: ${YELLOW}$DISTRIBUTION_ID${NC}"
echo -e "Website URL: ${YELLOW}$WEBSITE_URL${NC}"
echo -e "\n${YELLOW}Note: CloudFront propagation may take 5-15 minutes${NC}"
