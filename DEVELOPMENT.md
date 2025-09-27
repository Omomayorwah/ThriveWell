# ThriveWell Development Guide

This guide covers development workflows, best practices, and contribution guidelines for the ThriveWell MERN Stack application.

## 🛠️ Development Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Git
- Code editor (VS Code recommended)

### Quick Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd ThriveWell

# Run the setup script
./scripts/setup.sh

# Start development servers
./scripts/start-dev.sh
```

### Manual Setup

```bash
# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration

# Frontend setup
cd ../frontend
npm install
cp .env.example .env
# Edit .env with your configuration

# Seed database
cd ../backend
npm run seed
```

## 🏗️ Project Architecture

### Backend Architecture

```
backend/
├── config/           # Configuration files
├── middleware/       # Express middleware
├── models/          # Mongoose models
├── routes/          # API route handlers
├── scripts/         # Utility scripts
└── server.js        # Application entry point
```

**Key Components:**
- **Models**: Define data structure and validation
- **Routes**: Handle HTTP requests and responses
- **Middleware**: Authentication, validation, error handling
- **Config**: Database connection and environment setup

### Frontend Architecture

```
frontend/src/
├── components/      # React components
│   ├── Auth/       # Authentication components
│   ├── Dashboard/  # Dashboard components
│   ├── Layout/     # Layout components
│   ├── Mood/       # Mood tracking
│   ├── Skills/     # Skill trees
│   └── Professional/ # Professional features
├── contexts/       # React contexts
├── services/       # API service layer
└── App.js         # Main application component
```

**Key Components:**
- **Components**: Reusable UI components
- **Contexts**: Global state management
- **Services**: API communication layer

## 🔧 Development Workflow

### 1. Feature Development

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
# Test locally
npm test

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

### 2. Database Changes

```bash
# Create migration script
cd backend/scripts
touch migration-001-add-new-field.js

# Run migration
node migration-001-add-new-field.js

# Update seed data if needed
npm run seed
```

### 3. API Development

```bash
# Test API endpoints
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"password123","age":25}'

# Use Postman or Insomnia for complex testing
```

## 🧪 Testing

### Backend Testing

```bash
cd backend

# Run tests
npm test

# Test specific file
npm test -- --grep "User model"

# Coverage report
npm run test:coverage
```

### Frontend Testing

```bash
cd frontend

# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Test specific component
npm test -- --testNamePattern="Login"
```

### Integration Testing

```bash
# Start test environment
docker-compose -f docker-compose.test.yml up -d

# Run integration tests
npm run test:integration

# Cleanup
docker-compose -f docker-compose.test.yml down
```

## 📝 Code Standards

### JavaScript/Node.js

```javascript
// Use ES6+ features
const user = await User.findById(id);

// Use async/await over callbacks
async function createUser(userData) {
  try {
    const user = await User.create(userData);
    return user;
  } catch (error) {
    throw new Error(`Failed to create user: ${error.message}`);
  }
}

// Use descriptive variable names
const userThriveScore = user.thriveScore.overall;
const isProfessionalUser = user.userType === 'professional';

// Use JSDoc for functions
/**
 * Calculate user's overall thrive score
 * @param {Object} thriveScore - User's thrive score object
 * @returns {number} Overall score
 */
function calculateOverallScore(thriveScore) {
  return Math.round(
    (thriveScore.physical + thriveScore.mental + thriveScore.emotional + 
     thriveScore.sexual + thriveScore.practical) / 5
  );
}
```

### React Components

```jsx
// Use functional components with hooks
import React, { useState, useEffect } from 'react';

function UserDashboard({ user }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const tasksData = await api.getDailyTasks();
      setTasks(tasksData);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard">
      {/* Component JSX */}
    </div>
  );
}

export default UserDashboard;
```

### CSS/Styling

```css
/* Use Tailwind CSS classes */
<div className="bg-white rounded-xl p-6 shadow-sm border">

/* Custom CSS for complex styles */
.custom-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Use CSS variables for theming */
:root {
  --primary-color: #7c3aed;
  --secondary-color: #3b82f6;
}
```

## 🔍 Debugging

### Backend Debugging

```bash
# Use Node.js debugger
node --inspect server.js

# Use VS Code debugger
# Add breakpoints in VS Code
# Press F5 to start debugging

# Use console.log strategically
console.log('User data:', JSON.stringify(user, null, 2));

# Use debug package
npm install debug
const debug = require('debug')('thrivewell:user');
debug('User created:', user);
```

### Frontend Debugging

```bash
# Use React Developer Tools
# Install browser extension

# Use console.log
console.log('Component state:', { user, tasks, loading });

# Use React DevTools Profiler
# Profile component performance

# Use Network tab
# Monitor API calls
```

### Database Debugging

```bash
# Connect to MongoDB
mongo mongodb://localhost:27017/thrivewell

# Query collections
db.users.find({ userType: 'professional' })

# Check indexes
db.users.getIndexes()

# Monitor queries
db.setProfilingLevel(2)
db.system.profile.find().sort({ ts: -1 }).limit(5)
```

## 🚀 Performance Optimization

### Backend Optimization

```javascript
// Use database indexes
userSchema.index({ email: 1 });
userSchema.index({ createdAt: -1 });

// Use pagination
const users = await User.find()
  .limit(limit)
  .skip(page * limit)
  .sort({ createdAt: -1 });

// Use lean queries for read-only operations
const users = await User.find().lean();

// Use aggregation for complex queries
const stats = await User.aggregate([
  { $group: { _id: '$userType', count: { $sum: 1 } } }
]);
```

### Frontend Optimization

```jsx
// Use React.memo for expensive components
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{/* Component content */}</div>;
});

// Use useMemo for expensive calculations
const expensiveValue = useMemo(() => {
  return calculateExpensiveValue(data);
}, [data]);

// Use useCallback for event handlers
const handleClick = useCallback(() => {
  // Handle click
}, [dependency]);

// Lazy load components
const LazyComponent = React.lazy(() => import('./LazyComponent'));
```

## 📦 Package Management

### Adding Dependencies

```bash
# Backend dependencies
cd backend
npm install new-package

# Frontend dependencies
cd frontend
npm install new-package

# Dev dependencies
npm install -D new-dev-package
```

### Updating Dependencies

```bash
# Check outdated packages
npm outdated

# Update packages
npm update

# Update specific package
npm install package@latest
```

## 🔄 Git Workflow

### Branch Naming

```bash
# Feature branches
feature/user-authentication
feature/mood-tracking

# Bug fixes
bugfix/login-error
bugfix/mobile-layout

# Hotfixes
hotfix/security-patch

# Releases
release/v1.0.0
```

### Commit Messages

```bash
# Use conventional commits
feat: add user registration
fix: resolve login validation error
docs: update API documentation
style: format code with prettier
refactor: extract user service
test: add unit tests for auth
chore: update dependencies
```

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No console.log statements
```

## 🐛 Common Issues & Solutions

### Backend Issues

1. **MongoDB Connection Error**
   ```bash
   # Check MongoDB is running
   sudo systemctl status mongod
   
   # Check connection string
   echo $MONGODB_URI
   ```

2. **JWT Token Issues**
   ```bash
   # Check JWT_SECRET is set
   echo $JWT_SECRET
   
   # Verify token format
   jwt.verify(token, process.env.JWT_SECRET)
   ```

3. **CORS Issues**
   ```javascript
   // Update CORS configuration
   app.use(cors({
     origin: ['http://localhost:3000', 'https://yourdomain.com'],
     credentials: true
   }));
   ```

### Frontend Issues

1. **API Connection Issues**
   ```bash
   # Check API URL
   echo $REACT_APP_API_URL
   
   # Check network tab in browser
   # Verify CORS headers
   ```

2. **Build Issues**
   ```bash
   # Clear cache
   npm start -- --reset-cache
   
   # Delete node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Styling Issues**
   ```bash
   # Check Tailwind CSS is properly configured
   # Verify class names are correct
   # Check for CSS conflicts
   ```

## 📚 Resources

### Documentation
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://reactjs.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

### Tools
- [Postman](https://www.postman.com/) - API testing
- [MongoDB Compass](https://www.mongodb.com/products/compass) - Database GUI
- [React Developer Tools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) - Browser extension

### Learning Resources
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [React Patterns](https://reactpatterns.com/)
- [MongoDB University](https://university.mongodb.com/)

This development guide provides comprehensive information for contributing to the ThriveWell project effectively and maintaining high code quality standards.
