# Deployment Guide

## Overview
This guide covers deployment options for the Member Benefits Dashboard across different environments and platforms.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Environment Configuration](#environment-configuration)
- [Local Development](#local-development)
- [Staging Deployment](#staging-deployment)
- [Production Deployment](#production-deployment)
- [Docker Deployment](#docker-deployment)
- [CI/CD Pipeline](#cicd-pipeline)
- [Monitoring & Logging](#monitoring--logging)
- [Troubleshooting](#troubleshooting)

## Prerequisites

### System Requirements
- Node.js 16.x or higher
- npm 8.x or higher
- Git for version control
- Docker (for containerized deployment)

### Access Requirements
- Repository access credentials
- Environment-specific configuration files
- SSL certificates for HTTPS
- Database connection strings
- Third-party API keys

## Environment Configuration

### Environment Variables

Create environment-specific `.env` files:

#### Development (`.env.development`)
```bash
# API Configuration
REACT_APP_API_URL=https://dev-api.healthbenefits.com/v1
REACT_APP_ENVIRONMENT=development

# Feature Flags
REACT_APP_ENABLE_ANALYTICS=false
REACT_APP_ENABLE_CHAT=true
REACT_APP_DEBUG_MODE=true

# Support Information
REACT_APP_SUPPORT_PHONE=1-800-DEV-HELP
REACT_APP_SUPPORT_EMAIL=dev-support@healthbenefits.com

# Analytics
REACT_APP_GOOGLE_ANALYTICS_ID=
REACT_APP_HOTJAR_ID=
```

#### Staging (`.env.staging`)
```bash
# API Configuration
REACT_APP_API_URL=https://staging-api.healthbenefits.com/v1
REACT_APP_ENVIRONMENT=staging

# Feature Flags
REACT_APP_ENABLE_ANALYTICS=true
REACT_APP_ENABLE_CHAT=true
REACT_APP_DEBUG_MODE=false

# Support Information
REACT_APP_SUPPORT_PHONE=1-800-STAGE-HELP
REACT_APP_SUPPORT_EMAIL=staging-support@healthbenefits.com

# Analytics
REACT_APP_GOOGLE_ANALYTICS_ID=GA-STAGING-ID
REACT_APP_HOTJAR_ID=HJ-STAGING-ID
```

#### Production (`.env.production`)
```bash
# API Configuration
REACT_APP_API_URL=https://api.healthbenefits.com/v1
REACT_APP_ENVIRONMENT=production

# Feature Flags
REACT_APP_ENABLE_ANALYTICS=true
REACT_APP_ENABLE_CHAT=true
REACT_APP_DEBUG_MODE=false

# Support Information
REACT_APP_SUPPORT_PHONE=1-800-HEALTH-1
REACT_APP_SUPPORT_EMAIL=support@healthbenefits.com

# Analytics
REACT_APP_GOOGLE_ANALYTICS_ID=GA-PRODUCTION-ID
REACT_APP_HOTJAR_ID=HJ-PRODUCTION-ID
```

## Local Development

### Setup
```bash
# Clone repository
git clone https://github.com/company/member-dashboard.git
cd member-dashboard

# Install dependencies
npm install

# Copy environment file
cp .env.development.example .env.development

# Start development server
npm start
```

### Development Server
- URL: `http://localhost:3000`
- Hot reload enabled
- Source maps enabled
- React DevTools compatible

### Build for Testing
```bash
# Create development build
npm run build:dev

# Serve locally
npx serve -s build
```

## Staging Deployment

### Automated Deployment (Recommended)

#### GitHub Actions Workflow
```yaml
# .github/workflows/staging.yml
name: Deploy to Staging

on:
  push:
    branches: [develop]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test -- --coverage --watchAll=false
    
    - name: Build application
      run: npm run build
      env:
        REACT_APP_API_URL: ${{ secrets.STAGING_API_URL }}
        REACT_APP_ENVIRONMENT: staging
    
    - name: Deploy to S3
      uses: aws-actions/configure-aws-credentials@v1
      with:
        aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
        aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        aws-region: us-east-1
    
    - name: Upload to S3
      run: aws s3 sync build/ s3://${{ secrets.STAGING_S3_BUCKET }} --delete
    
    - name: Invalidate CloudFront
      run: aws cloudfront create-invalidation --distribution-id ${{ secrets.STAGING_CLOUDFRONT_ID }} --paths "/*"
```

### Manual Deployment

#### AWS S3 + CloudFront
```bash
# Build for staging
npm run build:staging

# Upload to S3
aws s3 sync build/ s3://staging-member-dashboard --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id E1234567890ABC \
  --paths "/*"
```

#### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build:staging
netlify deploy --prod --dir=build
```

### Staging Environment
- URL: `https://staging.member-dashboard.healthbenefits.com`
- Auto-deployment from `develop` branch
- Basic authentication enabled
- Analytics and monitoring enabled

## Production Deployment

### Pre-deployment Checklist
- [ ] All tests passing
- [ ] Security audit completed
- [ ] Performance testing completed
- [ ] Accessibility testing completed
- [ ] Browser compatibility verified
- [ ] Mobile responsiveness tested
- [ ] SSL certificate valid
- [ ] CDN configuration verified
- [ ] Database migrations completed
- [ ] Third-party integrations tested

### Production Workflow
```yaml
# .github/workflows/production.yml
name: Deploy to Production

on:
  push:
    tags:
      - 'v*'

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run security audit
      run: npm audit --audit-level=moderate
    
    - name: Run tests
      run: npm test -- --coverage --watchAll=false
    
    - name: Build application
      run: npm run build
      env:
        REACT_APP_API_URL: ${{ secrets.PRODUCTION_API_URL }}
        REACT_APP_ENVIRONMENT: production
        REACT_APP_VERSION: ${{ github.ref_name }}
    
    - name: Deploy to Production
      # Production deployment steps
      run: |
        # Upload to production S3 bucket
        aws s3 sync build/ s3://${{ secrets.PRODUCTION_S3_BUCKET }} --delete
        
        # Invalidate production CloudFront
        aws cloudfront create-invalidation \
          --distribution-id ${{ secrets.PRODUCTION_CLOUDFRONT_ID }} \
          --paths "/*"
    
    - name: Notify deployment
      uses: 8398a7/action-slack@v3
      with:
        status: ${{ job.status }}
        channel: '#deployments'
        webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

### Production Environment
- URL: `https://member-dashboard.healthbenefits.com`
- Blue-green deployment strategy
- Multi-region deployment
- Auto-scaling enabled
- 24/7 monitoring

## Docker Deployment

### Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine as build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build application
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy build files
COPY --from=build /app/build /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
# docker-compose.yml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "80:80"
      - "443:443"
    environment:
      - NODE_ENV=production
    volumes:
      - ./ssl:/etc/ssl/certs
    restart: unless-stopped
    
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/ssl/certs
    depends_on:
      - web
    restart: unless-stopped
```

### Kubernetes Deployment
```yaml
# k8s/deployment.yml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: member-dashboard
  labels:
    app: member-dashboard
spec:
  replicas: 3
  selector:
    matchLabels:
      app: member-dashboard
  template:
    metadata:
      labels:
        app: member-dashboard
    spec:
      containers:
      - name: member-dashboard
        image: member-dashboard:latest
        ports:
        - containerPort: 80
        env:
        - name: NODE_ENV
          value: "production"
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "200m"
        livenessProbe:
          httpGet:
            path: /health
            port: 80
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /health
            port: 80
          initialDelaySeconds: 5
          periodSeconds: 5

---
apiVersion: v1
kind: Service
metadata:
  name: member-dashboard-service
spec:
  selector:
    app: member-dashboard
  ports:
    - protocol: TCP
      port: 80
      targetPort: 80
  type: LoadBalancer
```

## CI/CD Pipeline

### Pipeline Stages

#### 1. Source Control
- Git-based workflow
- Branch protection rules
- Required pull request reviews
- Automated branch merging

#### 2. Build & Test
```bash
# Install dependencies
npm ci

# Lint code
npm run lint

# Run unit tests
npm test -- --coverage --watchAll=false

# Run integration tests
npm run test:integration

# Security audit
npm audit --audit-level=moderate

# Build application
npm run build
```

#### 3. Quality Gates
- Code coverage > 80%
- Security vulnerabilities = 0
- Performance budget compliance
- Accessibility compliance (WCAG 2.1 AA)

#### 4. Deployment
- Automated deployment to staging
- Manual approval for production
- Blue-green deployment strategy
- Rollback capability

#### 5. Post-deployment
- Smoke tests
- Performance monitoring
- Error tracking
- User analytics

### Pipeline Configuration

#### Jenkins Pipeline
```groovy
pipeline {
    agent any
    
    tools {
        nodejs "Node-18"
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }
        
        stage('Lint & Test') {
            parallel {
                stage('Lint') {
                    steps {
                        sh 'npm run lint'
                    }
                }
                stage('Test') {
                    steps {
                        sh 'npm test -- --coverage --watchAll=false'
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'coverage',
                                reportFiles: 'index.html',
                                reportName: 'Coverage Report'
                            ])
                        }
                    }
                }
            }
        }
        
        stage('Security Audit') {
            steps {
                sh 'npm audit --audit-level=moderate'
            }
        }
        
        stage('Build') {
            steps {
                sh 'npm run build'
            }
            post {
                success {
                    archiveArtifacts artifacts: 'build/**', fingerprint: true
                }
            }
        }
        
        stage('Deploy to Staging') {
            when {
                branch 'develop'
            }
            steps {
                sh 'npm run deploy:staging'
            }
        }
        
        stage('Deploy to Production') {
            when {
                tag pattern: "v\\d+\\.\\d+\\.\\d+", comparator: "REGEXP"
            }
            steps {
                input message: 'Deploy to production?', ok: 'Deploy'
                sh 'npm run deploy:production'
            }
        }
    }
    
    post {
        always {
            cleanWs()
        }
        failure {
            slackSend(
                channel: '#deployments',
                color: 'danger',
                message: "Build failed: ${env.JOB_NAME} - ${env.BUILD_NUMBER}"
            )
        }
        success {
            slackSend(
                channel: '#deployments',
                color: 'good',
                message: "Build succeeded: ${env.JOB_NAME} - ${env.BUILD_NUMBER}"
            )
        }
    }
}
```

## Monitoring & Logging

### Application Monitoring

#### Health Checks
```javascript
// public/health.json
{
  "status": "healthy",
  "timestamp": "2025-10-21T10:30:00Z",
  "version": "1.0.0",
  "environment": "production",
  "dependencies": {
    "api": "healthy",
    "database": "healthy"
  }
}
```

#### Performance Monitoring
- Core Web Vitals tracking
- Real User Monitoring (RUM)
- Application Performance Monitoring (APM)
- Error tracking and alerting

#### Analytics Integration
```javascript
// Google Analytics 4
gtag('config', 'GA_MEASUREMENT_ID', {
  page_title: 'Member Dashboard',
  page_location: window.location.href,
  content_group1: 'Healthcare'
});

// Custom events
gtag('event', 'appointment_scheduled', {
  event_category: 'healthcare',
  event_label: 'new_appointment',
  value: 1
});
```

### Infrastructure Monitoring

#### AWS CloudWatch
- Application logs
- Performance metrics
- Custom dashboards
- Automated alerting

#### Alerting Rules
```yaml
# CloudWatch Alarms
ErrorRate:
  Type: AWS::CloudWatch::Alarm
  Properties:
    AlarmName: MemberDashboard-ErrorRate
    MetricName: ErrorRate
    Namespace: AWS/ApplicationELB
    Statistic: Average
    Period: 300
    EvaluationPeriods: 2
    Threshold: 5
    ComparisonOperator: GreaterThanThreshold
    AlarmActions:
      - !Ref SNSTopicArn

ResponseTime:
  Type: AWS::CloudWatch::Alarm
  Properties:
    AlarmName: MemberDashboard-ResponseTime
    MetricName: TargetResponseTime
    Namespace: AWS/ApplicationELB
    Statistic: Average
    Period: 300
    EvaluationPeriods: 2
    Threshold: 2
    ComparisonOperator: GreaterThanThreshold
```

## Troubleshooting

### Common Deployment Issues

#### Build Failures
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node --version
npm --version

# Run build with verbose logging
npm run build --verbose
```

#### Environment Variable Issues
```bash
# Check environment variables
printenv | grep REACT_APP

# Validate .env file format
cat .env.production

# Test with sample values
REACT_APP_API_URL=test npm run build
```

#### Deployment Failures
```bash
# Check AWS credentials
aws sts get-caller-identity

# Verify S3 bucket permissions
aws s3 ls s3://your-bucket-name

# Check CloudFront distribution
aws cloudfront get-distribution --id YOUR_DISTRIBUTION_ID
```

### Performance Issues

#### Bundle Size Analysis
```bash
# Analyze bundle size
npm run build
npx webpack-bundle-analyzer build/static/js/*.js

# Check for large dependencies
npm ls --depth=0 --long
```

#### Runtime Performance
```bash
# Enable performance profiling
REACT_APP_DEBUG_MODE=true npm start

# Check for memory leaks
npm run build
npx serve -s build --debug
```

### Security Issues

#### Dependency Vulnerabilities
```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Manual review
npm audit --json | jq '.vulnerabilities'
```

#### Content Security Policy
```nginx
# nginx.conf
add_header Content-Security-Policy "
  default-src 'self';
  script-src 'self' 'unsafe-inline' *.googleapis.com;
  style-src 'self' 'unsafe-inline' *.googleapis.com;
  img-src 'self' data: *.googleapis.com;
  connect-src 'self' *.healthbenefits.com;
  font-src 'self' *.googleapis.com;
";
```

### Rollback Procedures

#### Automated Rollback
```bash
# AWS S3 versioning rollback
aws s3api list-object-versions \
  --bucket production-member-dashboard \
  --prefix index.html

# Restore previous version
aws s3api copy-object \
  --copy-source production-member-dashboard/index.html?versionId=VERSION_ID \
  --bucket production-member-dashboard \
  --key index.html
```

#### Manual Rollback
```bash
# Deploy previous version
git checkout v1.0.0
npm run deploy:production

# Or use tagged release
docker pull member-dashboard:v1.0.0
docker tag member-dashboard:v1.0.0 member-dashboard:latest
```

## Support

### Deployment Support
- **Email**: devops@healthbenefits.com
- **Slack**: #deployment-support
- **On-call**: +1-555-DEVOPS-1

### Emergency Procedures
1. Identify severity level
2. Notify on-call engineer
3. Follow incident response playbook
4. Document resolution steps

---

**Last Updated**: October 21, 2025  
**Maintainer**: DevOps Team  
**Contact**: devops@healthbenefits.com