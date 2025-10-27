# Contributing Guide

## Welcome Contributors! 👋

Thank you for your interest in contributing to the Member Benefits Dashboard. This guide will help you get started with contributing to our healthcare platform.

## Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Documentation](#documentation)
- [Security](#security)

## Code of Conduct

### Our Pledge
We are committed to making participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, sex characteristics, gender identity and expression, level of experience, education, socio-economic status, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards
**Positive behaviors include:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Unacceptable behaviors include:**
- The use of sexualized language or imagery
- Trolling, insulting/derogatory comments, and personal or political attacks
- Public or private harassment
- Publishing others' private information without explicit permission
- Other conduct which could reasonably be considered inappropriate in a professional setting

## Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm 8.x or higher
- Git
- Code editor (VS Code recommended)

### Development Setup
```bash
# 1. Fork the repository on GitHub
# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/member-dashboard.git
cd member-dashboard

# 3. Add upstream remote
git remote add upstream https://github.com/healthbenefits/member-dashboard.git

# 4. Install dependencies
npm install

# 5. Copy environment file
cp .env.example .env.development

# 6. Start development server
npm start
```

### Project Structure
```
src/
├── components/          # React components
│   ├── Header/         # Header component with styles
│   ├── Sidebar/        # Navigation sidebar
│   ├── Dashboard/      # Main dashboard components
│   └── common/         # Shared components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── services/           # API service functions
├── constants/          # Application constants
├── assets/             # Static assets
└── __tests__/          # Test files
```

## Development Workflow

### Branch Strategy
We use GitFlow branching strategy:

- `main` - Production-ready code
- `develop` - Integration branch for features
- `feature/*` - Feature development branches
- `hotfix/*` - Emergency fixes for production
- `release/*` - Release preparation branches

### Working on Features

#### 1. Create Feature Branch
```bash
# Update develop branch
git checkout develop
git pull upstream develop

# Create feature branch
git checkout -b feature/appointment-scheduling
```

#### 2. Development Process
```bash
# Make your changes
# Stage changes
git add .

# Commit with conventional commit format
git commit -m "feat(appointments): add appointment scheduling functionality

- Add appointment form component
- Implement date/time picker
- Add doctor selection dropdown
- Update appointment service API calls

Closes #123"

# Push to your fork
git push origin feature/appointment-scheduling
```

#### 3. Keep Branch Updated
```bash
# Regular updates from develop
git checkout develop
git pull upstream develop
git checkout feature/appointment-scheduling
git rebase develop

# Resolve conflicts if any
git add .
git rebase --continue
```

### Commit Message Format

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

#### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or modifying tests
- `chore`: Maintenance tasks

#### Examples
```bash
# Feature
git commit -m "feat(wellness): add goal tracking dashboard"

# Bug fix
git commit -m "fix(appointments): resolve timezone display issue"

# Documentation
git commit -m "docs(api): update authentication section"

# Breaking change
git commit -m "feat(auth)!: change authentication flow

BREAKING CHANGE: Authentication now requires 2FA for all users"
```

## Coding Standards

### JavaScript/React Standards

#### Code Style
We use ESLint and Prettier for code formatting:

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

#### React Best Practices

**Component Structure:**
```javascript
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './ComponentName.css';

/**
 * ComponentName - Brief description
 * @param {Object} props - Component props
 * @param {string} props.title - Title to display
 * @param {Function} props.onAction - Action handler
 */
const ComponentName = ({ title, onAction }) => {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Effect logic
  }, []);

  const handleClick = () => {
    setIsLoading(true);
    onAction();
  };

  return (
    <div className="component-name">
      <h2>{title}</h2>
      <button onClick={handleClick} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Click me'}
      </button>
    </div>
  );
};

ComponentName.propTypes = {
  title: PropTypes.string.isRequired,
  onAction: PropTypes.func.isRequired
};

ComponentName.defaultProps = {
  title: 'Default Title'
};

export default ComponentName;
```

**Hooks Usage:**
```javascript
// Custom hook
const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await appointmentService.getAll();
      setAppointments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  return { appointments, loading, error, refetch: fetchAppointments };
};
```

### CSS Standards

#### Naming Conventions
Use BEM (Block Element Modifier) methodology:

```css
/* Block */
.appointment-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
}

/* Element */
.appointment-card__header {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

/* Modifier */
.appointment-card--confirmed {
  border-left: 4px solid #28a745;
}

.appointment-card__status--pending {
  color: #ffc107;
}
```

#### CSS Custom Properties
```css
:root {
  /* Colors */
  --color-primary: #007bff;
  --color-success: #28a745;
  --color-warning: #ffc107;
  --color-danger: #dc3545;
  --color-text: #2c3e50;
  --color-text-muted: #6c757d;
  --color-background: #f8f9fa;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Typography */
  --font-size-sm: 12px;
  --font-size-base: 14px;
  --font-size-lg: 16px;
  --font-size-xl: 18px;
  --font-size-xxl: 24px;
}
```

### File Organization

#### Component Files
```
ComponentName/
├── index.js              # Export file
├── ComponentName.js      # Main component
├── ComponentName.css     # Component styles
├── ComponentName.test.js # Component tests
└── README.md             # Component documentation
```

#### Service Files
```javascript
// services/appointmentService.js
const BASE_URL = process.env.REACT_APP_API_URL;

class AppointmentService {
  async getAll() {
    const response = await fetch(`${BASE_URL}/appointments`);
    if (!response.ok) {
      throw new Error('Failed to fetch appointments');
    }
    return response.json();
  }

  async create(appointment) {
    const response = await fetch(`${BASE_URL}/appointments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(appointment),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create appointment');
    }
    return response.json();
  }
}

export default new AppointmentService();
```

## Testing Guidelines

### Testing Strategy
- **Unit Tests**: Individual components and functions
- **Integration Tests**: Component interactions
- **End-to-End Tests**: User workflows
- **Accessibility Tests**: WCAG compliance

### Unit Testing with Jest & React Testing Library

```javascript
// ComponentName.test.js
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AppointmentCard from './AppointmentCard';

describe('AppointmentCard', () => {
  const mockAppointment = {
    id: 1,
    date: '2025-10-23',
    time: '14:00',
    doctor: 'Dr. Smith',
    type: 'Annual Physical'
  };

  const mockOnReschedule = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders appointment information correctly', () => {
    render(
      <AppointmentCard 
        appointment={mockAppointment} 
        onReschedule={mockOnReschedule} 
      />
    );

    expect(screen.getByText('Annual Physical')).toBeInTheDocument();
    expect(screen.getByText('Dr. Smith')).toBeInTheDocument();
    expect(screen.getByText('Oct 23, 2025')).toBeInTheDocument();
  });

  it('calls onReschedule when reschedule button is clicked', async () => {
    const user = userEvent.setup();
    
    render(
      <AppointmentCard 
        appointment={mockAppointment} 
        onReschedule={mockOnReschedule} 
      />
    );

    const rescheduleButton = screen.getByRole('button', { name: /reschedule/i });
    await user.click(rescheduleButton);

    expect(mockOnReschedule).toHaveBeenCalledWith(mockAppointment.id);
  });

  it('displays loading state while rescheduling', async () => {
    const user = userEvent.setup();
    
    render(
      <AppointmentCard 
        appointment={mockAppointment} 
        onReschedule={mockOnReschedule} 
        isRescheduling={true}
      />
    );

    expect(screen.getByText('Rescheduling...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reschedule/i })).toBeDisabled();
  });
});
```

### Integration Testing

```javascript
// AppointmentList.integration.test.js
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import AppointmentList from './AppointmentList';

const server = setupServer(
  rest.get('/api/appointments', (req, res, ctx) => {
    return res(
      ctx.json({
        appointments: [
          {
            id: 1,
            date: '2025-10-23',
            time: '14:00',
            doctor: 'Dr. Smith',
            type: 'Annual Physical'
          }
        ]
      })
    );
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('AppointmentList Integration', () => {
  it('fetches and displays appointments', async () => {
    render(<AppointmentList />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Annual Physical')).toBeInTheDocument();
    });

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });
});
```

### Accessibility Testing

```javascript
// accessibility.test.js
import { axe, toHaveNoViolations } from 'jest-axe';
import { render } from '@testing-library/react';
import AppointmentCard from './AppointmentCard';

expect.extend(toHaveNoViolations);

describe('AppointmentCard Accessibility', () => {
  it('should not have accessibility violations', async () => {
    const { container } = render(
      <AppointmentCard appointment={mockAppointment} />
    );
    
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

### Test Coverage
Maintain minimum test coverage:
- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%

```bash
# Run tests with coverage
npm test -- --coverage

# Generate coverage report
npm run test:coverage
```

## Pull Request Process

### Before Submitting

#### 1. Self Review Checklist
- [ ] Code follows style guidelines
- [ ] Self-review of the code completed
- [ ] Tests added for new functionality
- [ ] Tests pass locally
- [ ] Documentation updated if needed
- [ ] No console.log statements left
- [ ] Accessibility considerations addressed

#### 2. Pre-submission Commands
```bash
# Run all checks
npm run lint
npm test
npm run build

# Check bundle size
npm run analyze
```

### Pull Request Template

```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix (non-breaking change that fixes an issue)
- [ ] New feature (non-breaking change that adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] Accessibility testing completed

## Screenshots (if applicable)
Include screenshots for UI changes.

## Related Issues
Closes #123
Related to #456

## Checklist
- [ ] My code follows the style guidelines of this project
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes
```

### Review Process

#### Automated Checks
- ESLint validation
- Test suite execution
- Build verification
- Security scanning
- Bundle size analysis

#### Code Review Guidelines

**For Reviewers:**
- Check for logical errors
- Verify test coverage
- Ensure code readability
- Validate accessibility
- Confirm documentation updates

**Review Comments Format:**
```markdown
# Suggestion
Consider using useCallback to memoize this function:

```javascript
const handleSubmit = useCallback(() => {
  // implementation
}, [dependency]);
```

# Required Change
This function needs error handling:

```javascript
try {
  await apiCall();
} catch (error) {
  setError(error.message);
}
```

# Question
Why was this approach chosen over using a custom hook?
```

#### Approval Requirements
- 2 approvals required for main features
- 1 approval required for bug fixes
- All automated checks must pass
- No unresolved conversations

## Issue Reporting

### Bug Reports

Use the bug report template:

```markdown
**Bug Description**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
 - OS: [e.g. iOS]
 - Browser [e.g. chrome, safari]
 - Version [e.g. 22]

**Additional Context**
Add any other context about the problem here.
```

### Feature Requests

```markdown
**Is your feature request related to a problem?**
A clear and concise description of what the problem is.

**Describe the solution you'd like**
A clear and concise description of what you want to happen.

**Describe alternatives you've considered**
A clear and concise description of any alternative solutions or features you've considered.

**Additional context**
Add any other context or screenshots about the feature request here.
```

### Issue Labels

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements or additions to documentation
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention is needed
- `priority/high` - High priority issues
- `priority/medium` - Medium priority issues
- `priority/low` - Low priority issues

## Documentation

### Component Documentation

```javascript
/**
 * AppointmentCard - Displays appointment information with actions
 * 
 * @param {Object} props - Component props
 * @param {Object} props.appointment - Appointment data
 * @param {string} props.appointment.id - Unique appointment ID
 * @param {string} props.appointment.date - Appointment date (YYYY-MM-DD)
 * @param {string} props.appointment.time - Appointment time (HH:MM)
 * @param {string} props.appointment.doctor - Doctor name
 * @param {string} props.appointment.type - Type of appointment
 * @param {Function} props.onReschedule - Callback for rescheduling
 * @param {boolean} [props.isRescheduling=false] - Loading state
 * 
 * @example
 * <AppointmentCard
 *   appointment={{
 *     id: '1',
 *     date: '2025-10-23',
 *     time: '14:00',
 *     doctor: 'Dr. Smith',
 *     type: 'Annual Physical'
 *   }}
 *   onReschedule={(id) => console.log('Reschedule', id)}
 * />
 */
```

### API Documentation

Keep API documentation updated in `docs/API.md`:

```markdown
### Create Appointment

Creates a new appointment for the authenticated user.

**Endpoint:** `POST /api/appointments`

**Request Body:**
```json
{
  "doctorId": "DOC-123",
  "date": "2025-10-30",
  "time": "10:00",
  "type": "Consultation"
}
```

**Response:**
```json
{
  "id": 123,
  "date": "2025-10-30",
  "time": "10:00",
  "status": "confirmed"
}
```

**Error Responses:**
- `400` - Invalid request data
- `409` - Time slot not available
- `422` - Validation errors
```

## Security

### Security Guidelines

#### 1. Data Protection
- Never commit sensitive data (API keys, passwords)
- Use environment variables for configuration
- Sanitize user inputs
- Validate all data client and server-side

#### 2. Authentication & Authorization
```javascript
// Good: Check authentication status
const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      validateToken(token)
        .then(setUser)
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return { user, loading };
};
```

#### 3. Input Validation
```javascript
// Good: Validate and sanitize inputs
const validateAppointmentForm = (data) => {
  const errors = {};

  if (!data.date || !isValidDate(data.date)) {
    errors.date = 'Valid date is required';
  }

  if (!data.time || !isValidTime(data.time)) {
    errors.time = 'Valid time is required';
  }

  if (!data.doctorId || !isValidUUID(data.doctorId)) {
    errors.doctorId = 'Valid doctor selection is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
```

### Reporting Security Issues

**DO NOT** create public GitHub issues for security vulnerabilities.

Instead, email security@healthbenefits.com with:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

We will respond within 24 hours and work with you to resolve the issue.

## Recognition

### Contributors

We recognize contributors through:
- Contributor list in README
- Release notes mentions
- Community highlights
- Annual contributor awards

### Hall of Fame

Top contributors who have made significant impacts:
- [@contributor1](https://github.com/contributor1) - 50+ contributions
- [@contributor2](https://github.com/contributor2) - Major feature development
- [@contributor3](https://github.com/contributor3) - Documentation excellence

## Getting Help

### Community Support
- **GitHub Discussions**: Ask questions and share ideas
- **Slack Channel**: #member-dashboard-dev
- **Office Hours**: Fridays 2-3 PM EST

### Maintainer Contacts
- **Lead Maintainer**: @leaddev (email: lead@healthbenefits.com)
- **Frontend Lead**: @frontendlead (email: frontend@healthbenefits.com)
- **DevOps Lead**: @devopslead (email: devops@healthbenefits.com)

---

Thank you for contributing to the Member Benefits Dashboard! Your efforts help improve healthcare access and experience for thousands of members. 🙏

**Last Updated**: October 21, 2025  
**Maintainer**: Development Team  
**Contact**: dev-team@healthbenefits.com