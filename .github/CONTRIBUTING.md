# Contributing Guidelines

Thank you for your interest in contributing to the Webhook Forwarding Service! This document provides guidelines and instructions for contributing to this project.

## Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Issues](#reporting-issues)

## Code of Conduct

### Our Pledge
We are committed to providing a welcoming and inclusive environment for all contributors, regardless of experience level, gender, identity, race, religion, or nationality.

### Expected Behavior
- Be respectful and considerate in communication
- Welcome newcomers and help them get started
- Accept constructive criticism gracefully
- Focus on what is best for the community and project
- Show empathy towards other community members

### Unacceptable Behavior
- Harassment, discrimination, or offensive comments
- Trolling or deliberately disruptive behavior
- Publishing others' private information
- Any conduct that would be inappropriate in a professional setting

## Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager
- Firebase project with Firestore enabled
- Git for version control
- Code editor (VS Code recommended)

### Project Structure
```
webhook-forwarding/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   └── routes/          # Route definitions
├── .env                 # Environment variables (not committed)
├── package.json         # Dependencies
└── server.js           # Application entry point
```

## Development Setup

### 1. Fork and Clone
```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/webhook-forwarding.git
cd webhook-forwarding
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
# Copy example environment file
cp .env.example .env

# Edit .env with your Firebase credentials and Meta token
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Verify Setup
```bash
# Test health endpoint
curl http://localhost:3000/health
```

## How to Contribute

### Types of Contributions

**Bug Fixes**
- Fix issues listed in GitHub Issues
- Include test cases demonstrating the bug
- Update documentation if behavior changes

**New Features**
- Discuss in an issue before starting major work
- Follow existing patterns and conventions
- Include comprehensive tests
- Update ARCHITECTURE.md and PRODUCT.md if needed

**Documentation**
- Fix typos or clarify existing docs
- Add examples or use cases
- Translate documentation
- Improve README or guides

**Code Refactoring**
- Improve code quality without changing behavior
- Add comments for complex logic
- Follow established patterns

## Coding Standards

### JavaScript Style Guide

**General Principles**
- Use meaningful variable and function names
- Keep functions small and focused (single responsibility)
- Avoid deep nesting (max 3 levels)
- Write self-documenting code with clear logic

**Formatting**
```javascript
// Use 2 spaces for indentation
// Use single quotes for strings
// Add semicolons at end of statements
// Use camelCase for variables and functions
// Use PascalCase for classes

// Good
const webhookService = new WebhookService(db);
const activeWebhooks = await service.getActiveWebhooks();

// Bad
const webhook_service = new webhookService(db);
const ActiveWebhooks = await service.get_active_webhooks()
```

**Error Handling**
```javascript
// Always use try-catch in async functions
async function createWebhook(data) {
  try {
    // Validate input
    if (!data.url) {
      throw new Error('URL is required');
    }
    
    // Process
    const result = await service.create(data);
    return result;
  } catch (error) {
    // Log with context
    console.error('Error creating webhook:', error);
    throw error;
  }
}
```

**Async/Await**
```javascript
// Prefer async/await over promises
// Good
async function getData() {
  const data = await fetchData();
  return data;
}

// Avoid callback hell
```

### File Organization

**Services** (`src/services/`)
- Contains business logic
- No direct HTTP handling
- Returns data or throws errors
- One class per file

**Controllers** (`src/controllers/`)
- Handles HTTP requests/responses
- Calls service methods
- Formats responses
- Handles HTTP-specific errors

**Routes** (`src/routes/`)
- Defines API endpoints
- Maps URLs to controller methods
- Minimal logic

### Naming Conventions

**Files**
- `camelCase.js` for all files
- Match class/export name: `WebhookService` → `webhookService.js`

**Functions**
- Verbs for actions: `createWebhook()`, `getMessages()`
- Boolean functions start with `is/has/should`: `isActive()`

**Variables**
- Descriptive names: `activeWebhooks` not `arr`
- Constants in UPPER_SNAKE_CASE: `MAX_RETRIES`

**Collections (Firestore)**
- Plural nouns: `webhooks`, `meta_messages`
- Snake_case for multi-word: `forwarding_logs`

## Testing Guidelines

### Writing Tests
```javascript
// Test file naming: *.test.js
// Example: webhookService.test.js

describe('WebhookService', () => {
  describe('create', () => {
    it('should create webhook with valid data', async () => {
      // Arrange
      const data = { url: 'https://example.com' };
      
      // Act
      const result = await service.create(data);
      
      // Assert
      expect(result).toHaveProperty('id');
      expect(result.url).toBe(data.url);
    });

    it('should throw error when URL is missing', async () => {
      // Arrange
      const data = {};
      
      // Act & Assert
      await expect(service.create(data)).rejects.toThrow('URL is required');
    });
  });
});
```

### Test Coverage
- Aim for 80%+ code coverage
- Test happy paths and edge cases
- Test error conditions
- Mock external dependencies (Firestore, Axios)

### Running Tests
```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test webhookService.test.js
```

## Pull Request Process

### Before Submitting

1. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/issue-number-description
   ```

2. **Make Changes**
   - Follow coding standards
   - Write/update tests
   - Update documentation

3. **Test Locally**
   ```bash
   npm test
   npm run dev
   ```

4. **Commit Changes**
   ```bash
   # Use conventional commits
   git commit -m "feat: add retry mechanism for failed forwards"
   git commit -m "fix: prevent infinite forwarding loops"
   git commit -m "docs: update API documentation"
   ```

### Commit Message Format
```
<type>: <subject>

<body (optional)>

<footer (optional)>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements

**Example**:
```
feat: add webhook retry mechanism

Implements exponential backoff retry logic for failed webhook
deliveries. Retries up to 3 times with increasing delays.

Closes #42
```

### Submitting PR

1. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create Pull Request**
   - Go to GitHub and create PR from your fork
   - Fill out the PR template completely
   - Reference related issues

3. **PR Checklist**
   - [ ] Code follows style guidelines
   - [ ] Tests added/updated and passing
   - [ ] Documentation updated
   - [ ] Commit messages follow convention
   - [ ] No merge conflicts
   - [ ] Self-review completed

### PR Review Process
- Maintainers will review within 3-5 business days
- Address feedback and push updates
- Keep discussions respectful and constructive
- Once approved, maintainer will merge

## Reporting Issues

### Bug Reports
Use the bug report template and include:
- Clear, descriptive title
- Steps to reproduce
- Expected vs actual behavior
- Environment details (Node version, OS, etc.)
- Error messages/logs
- Screenshots if applicable

**Example**:
```markdown
**Description**
Webhook forwarding fails when URL contains query parameters

**Steps to Reproduce**
1. Create webhook with URL: https://example.com/webhook?token=abc
2. Trigger Meta webhook
3. Check logs

**Expected Behavior**
Should forward to URL with query params intact

**Actual Behavior**
Error: Invalid URL format

**Environment**
- Node.js: 18.0.0
- OS: Ubuntu 22.04
```

### Feature Requests
Use the feature request template and include:
- Problem you're trying to solve
- Proposed solution
- Alternative solutions considered
- Additional context

### Questions
- Check existing documentation first
- Search closed issues
- Use GitHub Discussions for general questions
- Be specific and provide context

## Development Tips

### Debugging
```bash
# Enable verbose logging
DEBUG=* npm run dev

# Use Node debugger
node --inspect src/server.js
```

### Database Queries
```javascript
// Use Firestore local emulator for testing
// Install: npm install -g firebase-tools
// Run: firebase emulators:start --only firestore
```

### Code Review Checklist
- [ ] Code is clean and readable
- [ ] No console.log statements (use proper logging)
- [ ] No commented-out code
- [ ] No hardcoded values (use env vars)
- [ ] Error handling is comprehensive
- [ ] Functions are documented
- [ ] No security vulnerabilities

## Getting Help

- **Documentation**: Check README.md, ARCHITECTURE.md, PRODUCT.md
- **Issues**: Search existing GitHub issues
- **Discussions**: Use GitHub Discussions for questions
- **Contact**: Open an issue for maintainer assistance

## License
By contributing, you agree that your contributions will be licensed under the same license as the project (see LICENSE file).

## Recognition
All contributors will be recognized in the project README. Thank you for making this project better!

---

**Happy Contributing! 🎉**

If you have questions about these guidelines, please open an issue for discussion.
