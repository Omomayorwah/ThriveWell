# ThriveWell Backend API

A comprehensive wellness and mental health platform backend built with Node.js, Express, and MongoDB.

## Features

- **User Management**: Registration, authentication, and profile management
- **Mood Tracking**: Log moods, get AI suggestions, and track emotional wellness
- **Task Management**: Daily tasks and habit tracking
- **Skill Development**: Structured learning paths for wellness skills
- **Professional Network**: Verified professionals offering specialized services
- **Thrive Scoring**: Comprehensive wellness scoring system

## Project Structure

```
backend/
├── config/
│   └── database.js          # Database connection configuration
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   ├── User.js              # User model with thrive scoring
│   ├── Professional.js      # Professional profile model
│   ├── Mood.js              # Mood tracking model
│   ├── Skill.js             # Skill/lesson model
│   └── Task.js              # Task management model
├── routes/
│   ├── users.js             # User authentication and profile routes
│   ├── moods.js             # Mood tracking routes
│   ├── tasks.js             # Task management routes
│   ├── skills.js            # Skill management routes
│   └── professionals.js    # Professional network routes
├── scripts/
│   └── seedData.js          # Database seeding script (to be created)
├── server.js                # Main server file
├── package.json             # Dependencies and scripts
├── .env.example             # Environment variables template
└── .gitignore               # Git ignore rules
```

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/thrivewell
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   NODE_ENV=development
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Mood Tracking
- `POST /api/moods` - Log a mood entry
- `GET /api/moods` - Get mood history
- `GET /api/moods/analytics` - Get mood analytics

### Task Management
- `GET /api/tasks/daily` - Get daily tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id/complete` - Complete a task

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/:id` - Get skill by ID
- `POST /api/skills` - Create skill (Professional only)

### Professionals
- `GET /api/professionals` - Get all professionals
- `GET /api/professionals/:id` - Get professional by ID
- `POST /api/professionals` - Create professional profile

## Models

### User
- Basic user information and authentication
- Thrive scoring system (physical, mental, emotional, sexual, practical)
- Skill tree progress tracking
- Streak and activity tracking

### Professional
- Professional verification system
- Specialty areas and credentials
- Competence scoring
- Availability and pricing

### Mood
- Mood logging with intensity levels
- AI-powered suggestions
- Trigger and activity tracking

### Skill
- Structured learning content
- Difficulty levels and prerequisites
- Progress tracking and statistics

### Task
- Daily, weekly, and custom tasks
- Priority and point systems
- Recurring task support

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting
- Helmet.js security headers
- Input validation and sanitization

## Development

- **Development server**: `npm run dev` (uses nodemon for auto-restart)
- **Production server**: `npm start`
- **Database seeding**: `npm run seed` (when seed script is created)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/thrivewell` |
| `JWT_SECRET` | Secret key for JWT tokens | Required |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
