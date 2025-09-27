# ThriveWell Frontend

A modern React frontend for the ThriveWell wellness platform, built with React 18, React Router, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first design optimized for all devices
- **Authentication**: Secure login/register with JWT tokens
- **Dashboard**: Personalized wellness dashboard with ThriveScore
- **Mood Tracking**: Interactive mood logging with AI suggestions
- **Skill Trees**: Structured learning paths for wellness skills
- **Professional Dashboard**: Specialized interface for mental health professionals
- **Real-time Updates**: Live data synchronization with backend API

## Project Structure

```
frontend/
├── public/
│   ├── index.html              # Main HTML template
│   └── manifest.json           # PWA manifest
├── src/
│   ├── components/
│   │   ├── Auth/               # Authentication components
│   │   │   ├── Login.js        # Login form
│   │   │   └── Register.js     # Registration form
│   │   ├── Dashboard/          # Dashboard components
│   │   │   ├── Dashboard.js    # Main dashboard
│   │   │   ├── ThriveScoreCard.js # ThriveScore display
│   │   │   ├── DailyTasks.js   # Daily tasks list
│   │   │   └── QuickActions.js # Quick action buttons
│   │   ├── Layout/            # Layout components
│   │   │   ├── Layout.js       # Main layout wrapper
│   │   │   ├── Header.js       # App header
│   │   │   └── Navigation.js   # Bottom navigation
│   │   ├── Mood/               # Mood tracking
│   │   │   └── MoodTracker.js  # Mood logging interface
│   │   ├── Skills/             # Skills and learning
│   │   │   └── SkillTrees.js   # Skill tree browser
│   │   └── Professional/       # Professional features
│   │       └── ProfessionalDashboard.js # Professional dashboard
│   ├── contexts/
│   │   └── AuthContext.js      # Authentication context
│   ├── services/
│   │   └── api.js              # API service layer
│   ├── App.js                  # Main app component
│   ├── App.css                 # Global styles
│   ├── index.js                # App entry point
│   └── index.css               # Base styles
├── package.json                # Dependencies and scripts
├── .env.example               # Environment variables template
└── .gitignore                 # Git ignore rules
```

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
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
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. Start the development server:
   ```bash
   npm start
   ```

The app will open at `http://localhost:3000`.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Key Features

### Authentication
- Secure JWT-based authentication
- Protected routes with automatic redirects
- Persistent login state with localStorage
- User context for global state management

### Dashboard
- **ThriveScore**: Holistic wellness scoring across 5 pillars
- **Daily Tasks**: Personalized task management
- **Quick Actions**: Easy access to main features
- **Streak Tracking**: Daily engagement rewards

### Mood Tracking
- Interactive mood selection with emojis
- Intensity slider (1-10 scale)
- Optional journal entry (up to 2000 characters)
- AI-powered wellness suggestions
- Mood history and analytics

### Skill Trees
- Categorized learning paths (Physical, Mental, Emotional, Sexual, Practical)
- Progress tracking and completion percentages
- Premium content gating
- Difficulty levels (Beginner, Intermediate, Advanced)

### Professional Dashboard
- **CompetenceScore**: Professional rating system
- Client management and statistics
- Content creation tools
- Session scheduling
- Community moderation features

## Styling

The app uses Tailwind CSS for styling with:
- Custom color palette (purple/blue gradients)
- Responsive grid layouts
- Smooth transitions and hover effects
- Mobile-optimized touch targets
- Consistent spacing and typography

## State Management

- **React Context**: Global authentication state
- **Local State**: Component-level state with useState
- **API Integration**: Centralized API service with error handling
- **Persistent Storage**: JWT tokens in localStorage

## API Integration

The frontend communicates with the backend through a centralized API service (`src/services/api.js`) that handles:
- Authentication endpoints
- User profile management
- Mood tracking
- Task management
- Skill progress
- Professional features

## Responsive Design

The app is designed mobile-first with:
- Maximum width container (max-w-md) for optimal mobile experience
- Bottom navigation for easy thumb access
- Touch-friendly button sizes
- Optimized form layouts
- Responsive grid systems

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
