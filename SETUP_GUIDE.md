# Big Muscles - Complete Setup Guide

This guide will help you set up the Big Muscles fitness website locally and deploy it to production.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **PostgreSQL** (version 14 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Big_Muscles
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Environment Configuration
```bash
cp env.example .env
```

Edit the `.env` file with your configuration:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/big_muscles"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=5000
NODE_ENV="development"

# Cloudinary (for media storage)
CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN="http://localhost:3000"
```

#### Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed the database with sample data
npm run db:seed
```

#### Start Backend Server
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

### 3. Frontend Setup

#### Install Dependencies
```bash
cd ../frontend
npm install
```

#### Environment Configuration
```bash
cp env.local.example .env.local
```

Edit the `.env.local` file:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000

# App Configuration
NEXT_PUBLIC_APP_NAME="Big Muscles"
NEXT_PUBLIC_APP_DESCRIPTION="Your ultimate fitness companion"

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_PWA=true
```

#### Start Frontend Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 🗄️ Database Configuration

### PostgreSQL Setup

#### Install PostgreSQL (macOS)
```bash
brew install postgresql
brew services start postgresql
```

#### Install PostgreSQL (Ubuntu)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### Create Database
```bash
# Connect to PostgreSQL
sudo -u postgres psql

# Create database and user
CREATE DATABASE big_muscles;
CREATE USER your_username WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE big_muscles TO your_username;
\q
```

### Database Schema Overview

The application uses the following main tables:

- **users**: User accounts and profiles
- **exercises**: Exercise database with instructions and media
- **workout_plans**: Structured workout programs
- **workout_plan_exercises**: Exercises within workout plans
- **user_workout_plans**: User's active workout plans
- **workout_logs**: User's exercise tracking data
- **favorite_exercises**: User's favorited exercises

## 🔐 Authentication System

The app uses JWT-based authentication with the following features:

- User registration and login
- Password hashing with bcrypt
- JWT token generation and validation
- Protected routes and middleware
- User profile management

### Default Admin Account

After seeding the database, you can log in with:
- **Email**: admin@bigmuscles.com
- **Password**: admin123

## 📁 Project Structure

```
Big_Muscles/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── config/         # Database and service configs
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Authentication and validation
│   │   ├── routes/         # API route definitions
│   │   ├── utils/          # Utility functions
│   │   └── server.ts       # Main server file
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── migrations/     # Database migrations
│   └── package.json
├── frontend/               # Next.js React application
│   ├── src/
│   │   ├── app/           # Next.js 14 app router
│   │   ├── components/    # Reusable React components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API service functions
│   │   ├── store/         # State management (Zustand)
│   │   ├── types/         # TypeScript type definitions
│   │   └── utils/         # Utility functions
│   └── package.json
├── shared/                # Shared types and utilities
└── docs/                  # Documentation
```

## 🛠️ Development Workflow

### Backend Development

#### Adding New API Endpoints
1. Define the route in `src/routes/`
2. Create controller functions in `src/controllers/`
3. Add validation schemas using Zod
4. Update Prisma schema if needed
5. Run migrations: `npx prisma migrate dev`

#### Database Changes
```bash
# After modifying schema.prisma
npx prisma migrate dev --name your_migration_name
npx prisma generate
```

### Frontend Development

#### Adding New Pages
1. Create page component in `src/app/`
2. Add any required API services
3. Create reusable components in `src/components/`
4. Update types in `src/types/`

#### State Management
The app uses Zustand for state management:
- Authentication state in `src/store/authStore.tsx`
- Add new stores as needed for complex state

## 🚀 Deployment

### Backend Deployment (Railway/Render)

#### Railway Deployment
1. Connect your GitHub repository to Railway
2. Set environment variables in Railway dashboard
3. Deploy automatically on git push

#### Environment Variables for Production
```env
DATABASE_URL="your-production-database-url"
JWT_SECRET="your-production-jwt-secret"
NODE_ENV="production"
PORT=5000
CLOUDINARY_CLOUD_NAME="your-cloudinary-name"
CLOUDINARY_API_KEY="your-cloudinary-key"
CLOUDINARY_API_SECRET="your-cloudinary-secret"
CORS_ORIGIN="https://your-frontend-domain.com"
```

### Frontend Deployment (Vercel)

#### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set environment variables in Vercel dashboard
4. Deploy automatically on git push

#### Environment Variables for Production
```env
NEXT_PUBLIC_API_URL="https://your-backend-domain.com"
NEXT_PUBLIC_APP_NAME="Big Muscles"
NEXT_PUBLIC_APP_DESCRIPTION="Your ultimate fitness companion"
```

### Database Deployment

#### Railway PostgreSQL
1. Add PostgreSQL service in Railway
2. Copy the connection string to your backend environment variables

#### Neon/Supabase PostgreSQL
1. Create a new PostgreSQL database
2. Copy the connection string
3. Run migrations: `npx prisma migrate deploy`

## 🔧 Configuration Options

### Cloudinary Setup (Media Storage)
1. Create a Cloudinary account
2. Get your cloud name, API key, and API secret
3. Add them to your environment variables

### Email Service (Optional)
For user notifications and password resets:
1. Choose an email service (SendGrid, Mailgun, etc.)
2. Add email configuration to backend
3. Implement email templates

### Analytics (Optional)
1. Set up Google Analytics
2. Add tracking ID to frontend environment variables
3. Enable analytics in app settings

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

### End-to-End Testing
```bash
# Install Playwright or Cypress
npm install -g playwright
npx playwright test
```

## 📊 Monitoring and Analytics

### Application Monitoring
- Use services like Sentry for error tracking
- Set up uptime monitoring with Pingdom or UptimeRobot
- Monitor API performance with tools like New Relic

### Database Monitoring
- Monitor database performance and queries
- Set up alerts for slow queries
- Regular database backups

## 🔒 Security Considerations

### Backend Security
- JWT token expiration and refresh
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS configuration
- Environment variable security

### Frontend Security
- XSS protection
- CSRF protection
- Secure cookie handling
- Content Security Policy headers

## 🚨 Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Check connection string format
DATABASE_URL="postgresql://username:password@host:port/database"
```

#### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port in .env
PORT=5001
```

#### Prisma Issues
```bash
# Reset database (WARNING: This will delete all data)
npx prisma migrate reset

# Regenerate Prisma client
npx prisma generate
```

#### Frontend Build Issues
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Getting Help

1. Check the GitHub Issues page
2. Review the documentation
3. Check the console logs for error messages
4. Verify environment variables are set correctly

## 📝 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [React Query Documentation](https://tanstack.com/query/latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Add tests if applicable
5. Commit your changes: `git commit -m 'Add some feature'`
6. Push to the branch: `git push origin feature/your-feature-name`
7. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
