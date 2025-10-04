# Big Muscles - Fitness Website

A comprehensive fitness website built with Next.js, Node.js, and PostgreSQL, inspired by MuscleWiki.

## 🚀 Features

- **Interactive Exercise Explorer**: Browse exercises by muscle groups with clickable body diagram
- **Detailed Exercise Information**: Video demos, step-by-step instructions, and tips
- **Workout Plans**: Categorized by difficulty and goals (muscle gain, fat loss)
- **Nutrition Tools**: Calorie calculator and macro breakdown
- **User Authentication**: JWT-based auth with progress tracking
- **Responsive Design**: Mobile-first, PWA-ready
- **SEO Optimized**: Server-side rendering with Next.js

## 📁 Project Structure

```
Big_Muscles/
├── frontend/          # Next.js React application
├── backend/           # Node.js Express API
├── shared/           # Shared types and utilities
└── docs/             # Documentation
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR/SSG
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animations
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Prisma** - ORM and database toolkit
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Cloudinary** - Media storage

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd Big_Muscles
```

2. **Install dependencies**
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. **Environment Setup**
```bash
# Backend (.env)
DATABASE_URL="postgresql://username:password@localhost:5432/big_muscles"
JWT_SECRET="your-super-secret-jwt-key"
CLOUDINARY_CLOUD_NAME="your-cloudinary-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Frontend (.env.local)
NEXT_PUBLIC_API_URL="http://localhost:5000"
```

4. **Database Setup**
```bash
cd backend
npx prisma migrate dev
npx prisma db seed
```

5. **Start Development Servers**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Exercises
- `GET /api/exercises` - Get all exercises with filters
- `GET /api/exercises/:id` - Get exercise details
- `POST /api/exercises` - Create exercise (admin)

### Workout Plans
- `GET /api/workout-plans` - Get workout plans
- `GET /api/workout-plans/:id` - Get workout plan details

### Nutrition
- `POST /api/nutrition/calculate-calories` - Calculate daily calories
- `POST /api/nutrition/calculate-macros` - Calculate macronutrients

## 🔧 Development

### Database Migrations
```bash
cd backend
npx prisma migrate dev --name migration_name
```

### Code Generation
```bash
# Generate Prisma client
npx prisma generate

# Generate API types
npm run generate-types
```

### Testing
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Backend (Render/Railway)
1. Connect your repository
2. Set environment variables
3. Deploy with automatic builds

### Frontend (Vercel)
1. Connect your repository
2. Set environment variables
3. Deploy with automatic builds

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
