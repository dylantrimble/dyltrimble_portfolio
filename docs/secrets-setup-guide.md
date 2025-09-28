# GitHub Secrets Setup Guide

## Overview

This guide walks you through setting up the required GitHub repository secrets for the Jira-OpenCode integration. Using GitHub secrets is the **best practice** for storing sensitive credentials like API keys and tokens.

## Why GitHub Secrets?

✅ **Secure**: Encrypted and only accessible during workflow execution  
✅ **Auditable**: Usage is logged and trackable  
✅ **Scoped**: Limited to specific repositories and workflows  
✅ **Standard**: Industry best practice for CI/CD credentials  

## Required Secrets

### 1. Jira Configuration

#### `JIRA_BASE_URL`
- **Description**: Your Jira Cloud instance URL
- **Format**: `https://yourcompany.atlassian.net`
- **Important**: No trailing slash (`/`)

#### `JIRA_EMAIL`
- **Description**: Email address for Jira API authentication
- **Format**: `your-email@company.com`
- **Requirements**: Must have appropriate Jira permissions

#### `JIRA_API_TOKEN`
- **Description**: Jira API token for secure authentication
- **How to create**:
  1. Go to [Atlassian Account Settings](https://id.atlassian.com/manage-profile/security/api-tokens)
  2. Click "Create API token"
  3. Give it a descriptive label (e.g., "GitHub OpenCode Integration")
  4. Copy the generated token immediately (you can't view it again)
- **Required permissions**:
  - Browse projects
  - Edit issues
  - Add comments  
  - Transition issues

### 2. Anthropic/OpenCode Configuration

#### `ANT_API_KEY` *(Required)*
- **Description**: Anthropic API key for OpenCode CLI authentication
- **How to get**:
  1. Go to [Anthropic Console](https://console.anthropic.com/)
  2. Sign in or create an account
  3. Navigate to API Keys section
  4. Create a new API key
  5. Copy the key (starts with `sk-ant-api03-...`)
- **Note**: Required for OpenCode to access Claude/Anthropic services

### 3. Optional Notification Secrets

#### `SLACK_WEBHOOK_URL` *(Optional)*
- **Description**: Slack webhook for workflow notifications
- **How to create**:
  1. In Slack, go to Apps > Incoming Webhooks
  2. Add to your workspace
  3. Choose a channel for notifications
  4. Copy the webhook URL
- **Format**: `https://hooks.slack.com/services/T.../B.../...`

#### `TEAMS_WEBHOOK_URL` *(Optional)*
- **Description**: Microsoft Teams webhook for notifications
- **How to create**:
  1. In Teams, go to the channel where you want notifications
  2. Click ⋯ > Connectors > Incoming Webhook
  3. Configure and copy the webhook URL

## Step-by-Step Setup

### 1. Navigate to Repository Secrets
1. Go to your GitHub repository
2. Click **Settings** tab
3. In the left sidebar, click **Secrets and variables** > **Actions**
4. Click the **Repository secrets** tab

### 2. Add Each Secret
For each required secret:

1. Click **New repository secret**
2. Enter the **Name** (exactly as listed above, case-sensitive)
3. Enter the **Value** (your actual credential/URL)
4. Click **Add secret**

### 3. Verify Setup
Create these secrets in this order:

```bash
# Required secrets
JIRA_BASE_URL=https://yourcompany.atlassian.net
JIRA_EMAIL=your-email@company.com
JIRA_API_TOKEN=ATATT3xFfGF0...your-token-here
ANT_API_KEY=sk-ant-api03-...your-anthropic-key-here

# Optional notification secrets
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
TEAMS_WEBHOOK_URL=https://outlook.office.com/webhook/...
```

## Security Best Practices

### ✅ Do's
- **Use descriptive names**: When creating API tokens, use clear descriptions
- **Limit permissions**: Only grant minimum required permissions
- **Regular rotation**: Rotate API tokens periodically
- **Monitor usage**: Check Jira admin logs for API usage
- **Team access**: Only share with team members who need access

### ❌ Don'ts
- **Never commit secrets**: Don't put credentials in code or config files
- **Don't share tokens**: Each team member should have their own tokens
- **Don't use personal accounts**: Use service accounts when possible
- **Don't over-permission**: Avoid giving admin rights unless necessary

## Testing Your Setup

### 1. Test Jira Connection
```bash
# Manual API test (replace with your values)
curl -u "your-email@company.com:your-api-token" \
  "https://yourcompany.atlassian.net/rest/api/3/myself"
```

### 2. Run Test Workflow
```bash
# Trigger the workflow manually with a test ticket
gh workflow run jira-opencode-orchestrator.yml \
  -f jira_ticket_id=TEST-123 \
  -f force_rebuild=true
```

### 3. Check Workflow Logs
1. Go to **Actions** tab in your repository
2. Look for the workflow run
3. Check for authentication errors
4. Verify API calls are successful

## Troubleshooting

### Common Issues

#### "Unauthorized" Error
- **Cause**: Invalid email/token combination
- **Solution**: Verify email and regenerate API token

#### "Forbidden" Error  
- **Cause**: Insufficient Jira permissions
- **Solution**: Contact Jira admin to grant required permissions

#### "Not Found" Error
- **Cause**: Incorrect Jira base URL
- **Solution**: Verify URL format (no trailing slash)

#### Workflow Can't Access Secrets
- **Cause**: Secret name mismatch
- **Solution**: Check exact spelling and case sensitivity

### Debug Commands

```bash
# Check if secrets are properly loaded (values will be masked)
echo "JIRA_BASE_URL: ${{ secrets.JIRA_BASE_URL }}"
echo "JIRA_EMAIL: ${{ secrets.JIRA_EMAIL }}"
echo "JIRA_TOKEN_SET: ${{ secrets.JIRA_API_TOKEN != '' }}"
echo "ANT_KEY_SET: ${{ secrets.ANT_API_KEY != '' }}"
```

## Maintenance

### Regular Tasks
- **Monthly**: Review and rotate API tokens
- **Quarterly**: Audit secret usage and permissions
- **Annually**: Review and update security practices

### When Team Members Leave
1. Revoke their personal API tokens
2. Regenerate shared service account tokens
3. Update repository secrets with new tokens

## Advanced Configuration

### Organization-Level Secrets
For multiple repositories, consider organization-level secrets:

1. Go to Organization **Settings**
2. **Secrets and variables** > **Actions**
3. Add organization secrets
4. Configure repository access

### Environment-Specific Secrets
For different environments (dev/staging/prod):

1. Use **Environments** in repository settings
2. Configure environment-specific secrets
3. Require approvals for production deployments

---

## Quick Reference

| Secret Name | Required | Description |
|-------------|----------|-------------|
| `JIRA_BASE_URL` | ✅ | Jira instance URL |
| `JIRA_EMAIL` | ✅ | Authentication email |
| `JIRA_API_TOKEN` | ✅ | Jira API token |
| `ANT_API_KEY` | ✅ | Anthropic API for OpenCode |
| `SLACK_WEBHOOK_URL` | ❌ | Slack notifications |
| `TEAMS_WEBHOOK_URL` | ❌ | Teams notifications |

**Legend**: ✅ Required, ⚠️ Optional/Conditional, ❌ Optional

This setup ensures your Jira-OpenCode integration is secure, maintainable, and follows industry best practices for credential management.