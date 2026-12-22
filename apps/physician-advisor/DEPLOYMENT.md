# Deployment Guide

## Prerequisites

Before deploying the  UR-PA System, ensure you have:

1. **Firebase Project Setup**
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication with Email/Password provider
   - Enable Firestore Database
   - Enable Functions (for backend logic)

2. **Environment Configuration**
   - Copy `.env.local.example` to `.env.local`
   - Update all Firebase configuration values
   - Set up integration endpoints (CM Mart, ADT, RevCycle)

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run type checking
npm run type-check

# Run linting
npm run lint

# Build for production
npm run build
```

## Production Deployment

### Option 1: Vercel (Recommended)

1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on git push

### Option 2: Docker Deployment

```bash
# Build Docker image
docker build -t kent-urpa .

# Run container
docker run -p 3000:3000 kent-urpa
```

### Option 3: Manual Deployment

```bash
# Build application
npm run build

# Start production server
npm start
```

## Firebase Setup

### 1. Authentication Setup
- Enable Email/Password authentication
- Create user accounts for UR and PA staff
- Set up custom claims for roles

### 2. Firestore Database
- Use the provided security rules
- Set up collections: users, tasks, patients, appeals
- Configure indexes for queries

### 3. Functions Deployment
```bash
# Deploy Firebase Functions
firebase deploy --only functions
```

## Security Considerations

- Enable HTTPS only
- Configure CORS properly
- Implement rate limiting
- Regular security audits
- HIPAA compliance measures

## Monitoring and Logging

- Set up Firebase Analytics
- Configure error tracking
- Monitor performance metrics
- Set up alerts for critical issues

## Backup and Recovery

- Regular Firestore backups
- User data export procedures
- Disaster recovery plan
- Data retention policies

## Support

For deployment issues, contact the development team.
