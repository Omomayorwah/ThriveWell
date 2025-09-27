# ThriveWell MERN Stack - Complete Setup Guide

A comprehensive wellness and mental health platform built with MongoDB, Express.js, React, and Node.js.

## 🏗️ Project Structure

```
ThriveWell/
├── backend/
│   ├── config/
│   │   └── database.js          # Database connection configuration
│   ├── models/
│   │   ├── User.js              # User model with thrive scoring
│   │   ├── Professional.js      # Professional profile model
│   │   ├── Mood.js              # Mood tracking model
│   │   ├── Skill.js             # Skill/lesson model
│   │   └── Task.js              # Task management model
│   ├── routes/
│   │   ├── users.js             # User authentication and profile routes
│   │   ├── moods.js             # Mood tracking routes
│   │   ├── tasks.js             # Task management routes
│   │   ├── skills.js            # Skill management routes
│   │   └── professionals.js    # Professional network routes
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── scripts/
│   │   └── seedData.js          # Database seeding script
│   ├── server.js                # Main server file
│   ├── package.json             # Dependencies and scripts
│   ├── .env.example             # Environment variables template
│   └── .gitignore               # Git ignore rules
├── frontend/
│   ├── public/
│   │   ├── index.html           # Main HTML template
│   │   └── manifest.json        # PWA manifest
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/            # Authentication components
│   │   │   │   ├── Login.js     # Login form
│   │   │   │   └── Register.js  # Registration form
│   │   │   ├── Dashboard/       # Dashboard components
│   │   │   │   ├── Dashboard.js # Main dashboard
│   │   │   │   ├── ThriveScoreCard.js # ThriveScore display
│   │   │   │   ├── DailyTasks.js # Daily tasks list
│   │   │   │   └── QuickActions.js # Quick action buttons
│   │   │   ├── Layout/          # Layout components
│   │   │   │   ├── Layout.js    # Main layout wrapper
│   │   │   │   ├── Header.js    # App header
│   │   │   │   └── Navigation.js # Bottom navigation
│   │   │   ├── Mood/            # Mood tracking
│   │   │   │   └── MoodTracker.js # Mood logging interface
│   │   │   ├── Skills/          # Skills and learning
│   │   │   │   └── SkillTrees.js # Skill tree browser
│   │   │   └── Professional/   # Professional features
│   │   │       └── ProfessionalDashboard.js # Professional dashboard
│   │   ├── contexts/
│   │   │   └── AuthContext.js   # Authentication context
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.js               # Main app component
│   │   ├── App.css              # Global styles
│   │   ├── index.js             # App entry point
│   │   └── index.css            # Base styles with Tailwind
│   ├── package.json             # Dependencies and scripts
│   ├── tailwind.config.js       # Tailwind CSS configuration
│   ├── .env.example             # Environment variables template
│   └── .gitignore               # Git ignore rules
└── README.md                    # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### 1. Clone and Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration
# MONGODB_URI=mongodb://localhost:27017/thrivewell
# JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
# PORT=5000
# NODE_ENV=development
```

### 2. Setup Frontend

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration
# REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB
```bash
# If using local MongoDB
mongod

# Or if using MongoDB Atlas, ensure your connection string is in .env
```

### 4. Seed Database (Optional)
```bash
cd backend
npm run seed
```

### 5. Start Development Servers

**Backend:**
```bash
cd backend
npm run dev
```
The API will be available at `http://localhost:5000`

**Frontend:**
```bash
cd frontend
npm start
```
The app will be available at `http://localhost:3000`

## 📱 Features Implemented

### ✅ Authentication System
- User registration with age-based grouping
- JWT-based authentication
- Professional vs Basic user types
- Secure password hashing

### ✅ Dashboard Features
- **ThriveScore**: Holistic wellness tracking across 5 pillars
- **Daily Tasks**: Personalized task management with completion tracking
- **Streak System**: Gamified daily engagement
- **Quick Actions**: Easy navigation to key features

### ✅ Mood Tracking
- Emoji-based mood selection
- Intensity scaling (1-10)
- Journal entries with character limits
- **AI-Powered Suggestions**: Context-aware recommendations based on mood

### ✅ Skill Trees System
- Categorized learning paths
- Progress tracking
- **Freemium Model**: Premium content gating
- Difficulty levels and lesson structure

### ✅ Professional Dashboard
- CompetenceScore system
- Client and content statistics
- Activity tracking
- Performance metrics

### ✅ Mobile-First Design
- Responsive layout optimized for mobile
- Touch-friendly interactions
- Modern UI with Tailwind CSS
- Smooth animations and transitions

## 🔒 Security Features

- **Helmet.js**: Security headers
- **Rate Limiting**: API abuse prevention
- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: Mongoose schema validation
- **CORS Configuration**: Controlled cross-origin requests

## 📊 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update profile (protected)
- `PUT /api/users/subscription` - Update subscription (protected)

### Mood Tracking
- `POST /api/moods` - Log mood entry (protected)
- `GET /api/moods` - Get mood history (protected)
- `GET /api/moods/analytics` - Get mood analytics (protected)

### Tasks
- `GET /api/tasks/daily` - Get daily tasks (protected)
- `POST /api/tasks` - Create task (protected)
- `PUT /api/tasks/:id/complete` - Complete task (protected)

### Skills
- `GET /api/skills` - Get available skills (protected)
- `GET /api/skills/:id` - Get skill by ID
- `POST /api/skills` - Create skill (Professional only)
- `PUT /api/skills/:id` - Update skill (Professional only)

### Professionals
- `GET /api/professionals` - Get all professionals
- `GET /api/professionals/:id` - Get professional by ID
- `POST /api/professionals` - Create professional profile
- `PUT /api/professionals/:id` - Update professional profile

## 🧪 Testing

### Backend API Testing
```bash
cd backend

# Test user registration
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "age": 25
  }'

# Test user login
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🔧 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/thrivewell
JWT_SECRET=your-super-secret-jwt-key
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Deployment Options

### Option 1: Heroku + MongoDB Atlas
```bash
# Backend deployment
cd backend
heroku create thrivewell-api
heroku config:set MONGODB_URI=your_atlas_connection_string
heroku config:set JWT_SECRET=your_production_jwt_secret
git add .
git commit -m "Deploy backend"
git push heroku main

# Frontend deployment
cd frontend
npm run build
# Deploy build folder to Netlify or Vercel
```

### Option 2: DigitalOcean Droplet
```bash
# Install Node.js and MongoDB on Ubuntu server
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs mongodb

# Clone and setup your repository
git clone your-repo-url
cd thrivewell

# Setup backend
cd backend
npm install --production
pm2 start server.js --name thrivewell-api

# Setup frontend
cd ../frontend
npm install
npm run build
# Serve with nginx or apache
```

### Option 3: Docker Deployment
Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    container_name: thrivewell-mongo
    restart: always
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: root
      MONGO_INITDB_ROOT_PASSWORD: password
    volumes:
      - mongodb_data:/data/db

  backend:
    build: ./backend
    container_name: thrivewell-backend
    restart: always
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://root:password@mongodb:27017/thrivewell?authSource=admin
      - JWT_SECRET=your-jwt-secret
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    container_name: thrivewell-frontend
    restart: always
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

## 🎯 Next Steps for Production

1. **Enhanced Security**
   - Implement refresh tokens
   - Add email verification
   - Set up proper CORS policies
   - Add API documentation with Swagger

2. **Features to Add**
   - Push notifications
   - Real-time chat with professionals
   - Advanced analytics dashboard
   - Payment integration for subscriptions

3. **Performance Optimization**
   - Add Redis for caching
   - Implement database indexing
   - Add image optimization
   - Set up CDN for static assets

4. **Monitoring & Logging**
   - Add error tracking (Sentry)
   - Set up performance monitoring
   - Implement health checks
   - Add comprehensive logging

## 📝 Sample Data

After running the seed script, you'll have:

- **Basic User**: alex@example.com / password123
- **Professional**: sarah@example.com / password123
- Sample skills and tasks for testing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

---

This MERN stack implementation provides a solid foundation for the ThriveWell platform with all core MVP features implemented and ready for development and testing.
