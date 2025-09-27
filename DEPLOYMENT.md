# ThriveWell Deployment Guide

This guide covers various deployment options for the ThriveWell MERN Stack application.

## 🚀 Quick Deployment Options

### Option 1: Docker Compose (Recommended for Development)

```bash
# Clone the repository
git clone <your-repo-url>
cd ThriveWell

# Start all services with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

**Services:**
- MongoDB: `http://localhost:27017`
- Backend API: `http://localhost:5000`
- Frontend: `http://localhost:3000`

### Option 2: Heroku + Netlify/Vercel

#### Backend Deployment (Heroku)

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create Heroku app
cd backend
heroku create thrivewell-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_connection_string
heroku config:set JWT_SECRET=your_production_jwt_secret
heroku config:set NODE_ENV=production

# Deploy
git add .
git commit -m "Deploy backend"
git push heroku main
```

#### Frontend Deployment (Netlify)

```bash
cd frontend

# Build the application
npm run build

# Deploy to Netlify
# Option 1: Drag and drop the build folder to netlify.com
# Option 2: Connect your GitHub repository to Netlify

# Set environment variables in Netlify dashboard:
# REACT_APP_API_URL=https://thrivewell-api.herokuapp.com/api
```

#### Frontend Deployment (Vercel)

```bash
cd frontend

# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# REACT_APP_API_URL=https://thrivewell-api.herokuapp.com/api
```

### Option 3: DigitalOcean Droplet

#### Server Setup

```bash
# Connect to your droplet
ssh root@your-droplet-ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
apt-get update
apt-get install -y mongodb-org

# Install PM2 for process management
npm install -g pm2

# Install Nginx
apt install -y nginx
```

#### Application Deployment

```bash
# Clone repository
git clone <your-repo-url>
cd ThriveWell

# Setup backend
cd backend
npm install --production
cp .env.example .env
# Edit .env with production values

# Start backend with PM2
pm2 start server.js --name thrivewell-api
pm2 startup
pm2 save

# Setup frontend
cd ../frontend
npm install
npm run build

# Configure Nginx
sudo nano /etc/nginx/sites-available/thrivewell
```

#### Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /path/to/ThriveWell/frontend/build;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/thrivewell /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Option 4: AWS EC2 + RDS

#### EC2 Setup

```bash
# Launch EC2 instance (Ubuntu 20.04 LTS)
# Security groups: HTTP (80), HTTPS (443), SSH (22), Custom (3000, 5000)

# Connect to instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt update
sudo apt install nginx
```

#### RDS MongoDB Setup

```bash
# Create RDS MongoDB instance
# Note: AWS RDS doesn't support MongoDB, use MongoDB Atlas instead
# Or use DocumentDB (MongoDB-compatible)
```

#### Application Deployment

```bash
# Clone and setup (same as DigitalOcean)
# Use MongoDB Atlas connection string in .env
```

## 🔧 Environment Variables

### Production Backend (.env)

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/thrivewell?retryWrites=true&w=majority
JWT_SECRET=your-super-secure-jwt-secret-key-min-32-characters
PORT=5000
NODE_ENV=production
```

### Production Frontend (.env)

```env
REACT_APP_API_URL=https://your-backend-domain.com/api
REACT_APP_NAME=ThriveWell
```

## 🐳 Docker Deployment

### Single Container Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Scale services
docker-compose up -d --scale backend=3
```

### Kubernetes Deployment

Create `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: thrivewell-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: thrivewell-backend
  template:
    metadata:
      labels:
        app: thrivewell-backend
    spec:
      containers:
      - name: backend
        image: thrivewell-backend:latest
        ports:
        - containerPort: 5000
        env:
        - name: MONGODB_URI
          valueFrom:
            secretKeyRef:
              name: mongodb-secret
              key: uri
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: jwt-secret
              key: secret
---
apiVersion: v1
kind: Service
metadata:
  name: thrivewell-backend-service
spec:
  selector:
    app: thrivewell-backend
  ports:
  - port: 5000
    targetPort: 5000
  type: LoadBalancer
```

## 🔒 SSL/HTTPS Setup

### Let's Encrypt with Certbot

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### Nginx SSL Configuration

```nginx
server {
    listen 443 ssl;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    # Frontend
    location / {
        root /path/to/frontend/build;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

## 📊 Monitoring & Logging

### PM2 Monitoring

```bash
# Install PM2 monitoring
pm2 install pm2-logrotate

# Monitor processes
pm2 monit

# View logs
pm2 logs thrivewell-api
```

### Application Monitoring

```bash
# Install monitoring tools
npm install -g clinic

# Run performance analysis
clinic doctor -- node server.js
```

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "thrivewell-api"
        heroku_email: "your-email@example.com"
        appdir: "backend"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v1.2
      with:
        publish-dir: './frontend/build'
        production-branch: main
        github-token: ${{ secrets.GITHUB_TOKEN }}
        deploy-message: "Deploy from GitHub Actions"
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Issues**
   ```bash
   # Check MongoDB status
   sudo systemctl status mongod
   
   # Restart MongoDB
   sudo systemctl restart mongod
   ```

2. **Port Already in Use**
   ```bash
   # Find process using port
   sudo lsof -i :5000
   
   # Kill process
   sudo kill -9 <PID>
   ```

3. **Permission Issues**
   ```bash
   # Fix file permissions
   sudo chown -R $USER:$USER /path/to/project
   ```

4. **Environment Variables Not Loading**
   ```bash
   # Check .env file exists and has correct format
   cat .env
   
   # Restart application
   pm2 restart thrivewell-api
   ```

## 📈 Performance Optimization

### Database Optimization

```javascript
// Add indexes to models
// In User.js
userSchema.index({ email: 1 });
userSchema.index({ createdAt: -1 });

// In Mood.js
moodSchema.index({ userId: 1, createdAt: -1 });
```

### Caching

```bash
# Install Redis
sudo apt install redis-server

# Use Redis for session storage
npm install connect-redis express-session
```

### CDN Setup

```bash
# Use CloudFlare or AWS CloudFront
# Configure static asset caching
# Enable gzip compression
```

This deployment guide provides comprehensive options for deploying ThriveWell in various environments, from simple Docker setups to enterprise-grade Kubernetes deployments.
