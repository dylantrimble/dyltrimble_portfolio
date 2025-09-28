# Jira-OpenCode Automated Feature Development

## Overview

This document outlines the comprehensive automated workflow system that integrates Jira with OpenCode to automatically generate features and create pull requests based on Jira tickets. The system monitors Jira tickets with the "opencode" label and automatically implements the requested features.

## Architecture Overview

The system consists of multiple GitHub Actions workflows that work together:

```
Jira Ticket (with "opencode" label)
         ↓
🔄 Orchestrator Workflow
         ↓
📋 Ticket Processing Workflow
         ↓
🤖 OpenCode Generation
         ↓
🌿 Branch & PR Creation
         ↓
📝 Jira Update
```

## Workflow Components

### 1. Orchestrator Workflow (`jira-opencode-orchestrator.yml`)
**Triggers:**
- Manual dispatch with Jira ticket ID
- Scheduled runs every 30 minutes during business hours
- Webhook from Jira (when implemented)

**Responsibilities:**
- Discovers tickets with "opencode" label
- Validates ticket requirements
- Dispatches processing jobs
- Manages parallel ticket processing

### 2. Ticket Processing Workflow (`process-jira-ticket.yml`)
**Responsibilities:**
- Analyzes ticket content and complexity
- Sets up feature branch
- Generates code using OpenCode CLI
- Runs quality checks
- Creates pull requests
- Updates Jira ticket status

### 3. Reusable Actions
- `fetch-jira-ticket`: Retrieves complete ticket information
- `setup-opencode`: Configures OpenCode CLI environment
- `update-jira-ticket`: Manages Jira ticket updates and transitions

## Process Flow

### 1. Ticket Discovery
```yaml
# Automatic discovery using JQL
labels = "opencode" AND status in ("To Do", "In Progress")
```

### 2. Ticket Analysis
- **Component Type Detection**: Based on keywords in summary/description
- **Complexity Assessment**: Using story points and content analysis
- **Requirements Extraction**: Structured parsing of ticket content
- **File Impact Analysis**: Determines which files need modification

### 3. Code Generation
- **OpenCode CLI Integration**: Uses configured prompts and templates
- **Quality Assurance**: Automated linting, type checking, and builds
- **Testing**: Generates and runs basic tests
- **Documentation**: Updates relevant documentation files

### 4. Integration & Delivery
- **Branch Management**: Creates feature branches following naming conventions
- **Pull Request Creation**: Comprehensive PRs with testing instructions
- **Jira Integration**: Updates tickets with progress and links
- **Notifications**: Optional Slack/Teams integration

## Setup Instructions

### 1. Prerequisites
- Jira Cloud instance with API access
- GitHub repository with Actions enabled
- OpenCode CLI (install via npm: `npm install -g @sst/opencode`)

### 2. Configure Repository Secrets
Set up the required GitHub repository secrets for secure credential management.

**📖 See detailed setup instructions**: [Secrets Setup Guide](./secrets-setup-guide.md)

**Required secrets:**
- `JIRA_BASE_URL` - Your Jira instance URL
- `JIRA_EMAIL` - Email for Jira authentication  
- `JIRA_API_TOKEN` - Jira API token with appropriate permissions
- `ANT_API_KEY` - Anthropic API key for OpenCode authentication

**Optional secrets:**
- `SLACK_WEBHOOK_URL` - For Slack notifications
- `TEAMS_WEBHOOK_URL` - For Teams notifications

**Quick setup:**
1. Go to Repository Settings → Secrets and variables → Actions
2. Add each secret with the exact names listed above
3. Follow the [detailed guide](./secrets-setup-guide.md) for step-by-step instructions

### 3. Generate Jira API Token
1. Go to Jira → Profile → Personal Access Tokens
2. Create a new token with appropriate permissions:
   - Read issues and projects
   - Edit issues
   - Add comments
   - Transition issues

### 4. Configure Jira Labels
Create the following labels in your Jira project:
- `opencode` - Triggers automatic processing
- `opencode-processed` - Added after processing
- Component type labels: `component`, `page`, `api`, `style`, `bug-fix`
- Complexity labels: `low-complexity`, `medium-complexity`, `high-complexity`

### 5. Workflow Configuration
The workflows are automatically configured when you add the files to `.github/workflows/`. 

Key configuration options in `.opencode/config.json`:
- Project structure and naming conventions
- Jira ticket type mappings
- Code generation preferences
- Quality check settings

## Usage Guide

### For Developers

#### Creating Tickets for Automation
1. **Use the Issue Template**: Create tickets using the OpenCode feature request template
2. **Add the Label**: Ensure tickets have the "opencode" label
3. **Provide Details**: Include clear requirements and acceptance criteria
4. **Set Story Points**: Help the system understand complexity

#### Manual Triggering
```bash
# Trigger workflow for specific ticket
gh workflow run jira-opencode-orchestrator.yml \
  -f jira_ticket_id=PROJ-123 \
  -f force_rebuild=false
```

#### Monitoring Progress
- Check GitHub Actions tab for workflow runs
- Monitor Jira comments for updates
- Review generated pull requests

### For Project Managers

#### Best Practices for Ticket Creation
1. **Clear Descriptions**: Provide detailed requirements
2. **Acceptance Criteria**: Use checkboxes for clear deliverables  
3. **Component Labeling**: Add relevant component labels
4. **Story Point Estimation**: Set appropriate complexity levels

#### Monitoring Automation
- Track processed tickets via Jira filters
- Review code quality metrics in generated PRs
- Monitor team adoption and success rates

## Advanced Features

### Intelligent Ticket Analysis
The system uses multiple signals to understand ticket requirements:

```javascript
// Ticket Analysis Logic
const analyzeTicket = (ticket) => {
  return {
    componentType: detectComponentType(ticket.summary, ticket.description),
    complexity: mapStoryPointsToComplexity(ticket.storyPoints),
    affectedFiles: predictFileChanges(ticket.description),
    dependencies: extractDependencies(ticket.description),
    testingStrategy: determineTestingNeeds(ticket.type, ticket.complexity)
  };
};
```

### Code Generation Strategies

#### Component Generation
```typescript
// Example generated component structure
interface GeneratedComponentProps {
  // Props based on ticket requirements
}

export function GeneratedComponent({ ...props }: GeneratedComponentProps) {
  // Implementation based on Jira ticket description
  // - Follows TypeScript best practices
  // - Uses Tailwind CSS for styling
  // - Includes proper accessibility attributes
  // - Handles error states
}
```

#### API Endpoint Generation
```typescript
// Generated API route
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Implementation based on ticket requirements
  // - Input validation
  // - Error handling
  // - Type-safe responses
}
```

### Quality Assurance Pipeline

#### Automated Checks
1. **ESLint**: Code style and potential issues
2. **TypeScript**: Type safety validation
3. **Prettier**: Code formatting consistency
4. **Build**: Compilation and bundling verification
5. **Tests**: Generated and existing test execution

#### Code Review Integration
```yaml
# PR template includes:
- Automated quality check results
- Testing instructions specific to the feature
- Links to original Jira ticket
- Generated file summary
- Reviewer assignment based on component type
```

### Jira Integration Features

#### Automatic Transitions
```javascript
// Workflow state management
const TRANSITION_MAP = {
  'ticket_analyzed': 'In Progress',
  'code_generated': 'In Review', 
  'pr_created': 'Code Review',
  'pr_merged': 'Testing',
  'testing_complete': 'Done'
};
```

#### Smart Comments
```javascript
// Contextual Jira comments
const generateJiraComment = (stage, metadata) => {
  return {
    analyzing: "🔍 OpenCode is analyzing your ticket requirements...",
    generating: "⚡ Generating code based on your specifications...",
    reviewing: "👀 Code generated! Please review the pull request...",
    completed: "✅ Feature implementation completed and merged!"
  }[stage];
};
```

## Troubleshooting

### Common Issues

#### Jira Connection Problems
```bash
# Test Jira API connection
curl -u "email@company.com:api-token" \
  "https://company.atlassian.net/rest/api/3/myself"

# Common solutions:
- Verify API token is not expired
- Check Jira permissions for the user
- Ensure base URL is correct (no trailing slash)
```

#### OpenCode Generation Failures
```yaml
# Debug OpenCode issues:
- Check API key validity
- Verify project configuration
- Review ticket description clarity
- Ensure sufficient context in requirements
```

#### Workflow Permission Issues
```yaml
# Required GitHub permissions:
contents: write      # For creating branches and files
pull-requests: write # For creating PRs
issues: read        # For reading issue references
actions: read       # For workflow status
```

### Performance Optimization

#### Parallel Processing
- Maximum 3 concurrent ticket processing jobs
- Intelligent queuing for complex tickets
- Resource usage monitoring and throttling

#### Caching Strategies
```yaml
# Cache OpenCode CLI and dependencies
- uses: actions/cache@v3
  with:
    path: ~/.opencode
    key: opencode-${{ runner.os }}-${{ hashFiles('.opencode/config.json') }}
```

## Security Considerations

### Access Control
- **Repository Secrets**: Encrypted storage for sensitive API keys
- **Workflow Permissions**: Minimal required permissions only
- **Code Review**: All generated code requires human review
- **Branch Protection**: No direct pushes to main branch

### Code Safety
```yaml
# Security checks in generated code
- name: Security Scan
  run: |
    npm audit --audit-level high
    semgrep --config auto
```

### Data Privacy
- No sensitive data in logs or comments
- Jira credentials never exposed in workflow outputs
- Generated code reviewed for data exposure risks

## Monitoring and Analytics

### Metrics Tracking
```javascript
// Key metrics to monitor:
{
  ticketsProcessed: "Number of tickets automatically processed",
  successRate: "Percentage of successful code generations", 
  averageProcessingTime: "Time from ticket label to PR creation",
  codeQualityScore: "Automated quality assessment scores",
  developerSatisfaction: "Feedback on generated code quality"
}
```

### Reporting Dashboard
- Jira dashboard showing OpenCode processing stats
- GitHub insights for workflow performance
- Quality metrics trending over time

## Best Practices

### For Development Teams
1. **Start Small**: Begin with simple components and pages
2. **Iterative Improvement**: Refine prompts based on results
3. **Human Oversight**: Always review generated code thoroughly
4. **Feedback Loop**: Provide feedback to improve future generations

### For Ticket Writing
1. **Clear Requirements**: Specific, measurable acceptance criteria
2. **Context**: Include relevant background and constraints
3. **Examples**: Reference existing components or patterns
4. **Edge Cases**: Mention error handling and validation needs

### For Code Quality
1. **Standards Compliance**: Follow established coding conventions
2. **Testing**: Include test cases for generated functionality
3. **Documentation**: Update relevant documentation files
4. **Accessibility**: Ensure generated components meet a11y standards

## Future Roadmap

### Phase 1: Core Implementation ✅
- Jira integration and ticket processing
- Basic code generation workflows
- PR creation and Jira updates

### Phase 2: Enhanced Intelligence (Planned)
- Advanced prompt engineering
- Context-aware code generation
- Dependency analysis and management
- Performance optimization suggestions

### Phase 3: Team Collaboration (Future)
- Multi-repository support
- Team-specific code patterns
- Automated code review suggestions
- Integration with IDEs and development tools

### Phase 4: Enterprise Features (Future)
- Audit logging and compliance
- Role-based access control
- Custom workflow templates
- Enterprise security integrations

## Contributing

### Improving the System
1. **Workflow Enhancements**: Submit PRs for workflow improvements
2. **Template Updates**: Refine OpenCode prompts and templates
3. **Documentation**: Keep documentation current and comprehensive
4. **Bug Reports**: Report issues with detailed reproduction steps

### Configuration Updates
- Modify `.opencode/config.json` for project-specific needs
- Update Jira label mappings and transitions
- Customize code generation templates
- Adjust quality check thresholds

---

## Quick Reference

### Manual Workflow Trigger
```bash
gh workflow run jira-opencode-orchestrator.yml -f jira_ticket_id=PROJ-123
```

### Required Jira Labels
- `opencode` - Triggers processing
- Component types: `component`, `page`, `api`, `style`, `bug-fix`

### Key Files
- `.github/workflows/jira-opencode-orchestrator.yml` - Main orchestrator
- `.github/workflows/process-jira-ticket.yml` - Ticket processor
- `.opencode/config.json` - OpenCode configuration
- `.github/actions/` - Reusable action components

This system transforms how teams handle feature development by bridging the gap between project management and code implementation, enabling faster delivery while maintaining code quality standards.