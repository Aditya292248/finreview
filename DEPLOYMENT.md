# NiveshAI Deployment Configuration

## Environment Variables

### Backend (.env)
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://your-domain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=application/pdf,text/plain
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend-domain.com
VITE_APP_NAME=NiveshAI
VITE_APP_VERSION=1.0.0
```

## Deployment Instructions

### Option 1: Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy both frontend and backend as separate projects
4. Configure custom domain

### Option 2: Render
1. Create two services: one for frontend, one for backend
2. Set environment variables in Render dashboard
3. Configure build commands:
   - Frontend: `npm run build`
   - Backend: `npm run build && npm start`

### Option 3: Railway
1. Deploy backend first
2. Set environment variables
3. Deploy frontend with backend URL
4. Configure custom domain

## Build Commands
```bash
# Install dependencies
npm run install:all

# Build for production
npm run build

# Start production server
npm start
```

## Security Considerations
- Enable HTTPS in production
- Set up proper CORS policies
- Implement rate limiting
- Use environment variables for sensitive data
- Regular security updates

## Monitoring
- Set up error tracking (Sentry)
- Monitor API usage and costs
- Track user engagement metrics
- Set up uptime monitoring
