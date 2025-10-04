# Big Muscles API Documentation

## Base URL
- Development: `http://localhost:5000`
- Production: `https://your-api-domain.com`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Response Format

All API responses follow this format:

```json
{
  "success": true|false,
  "data": {}, // Response data (only on success)
  "error": "Error message", // Error message (only on failure)
  "message": "Success message" // Optional success message
}
```

## Endpoints

### Authentication

#### POST /api/auth/register
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "isAdmin": false,
      "createdAt": "2023-01-01T00:00:00.000Z"
    },
    "token": "jwt_token_here"
  },
  "message": "User registered successfully"
}
```

#### POST /api/auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "isAdmin": false
    },
    "token": "jwt_token_here"
  },
  "message": "Login successful"
}
```

#### GET /api/auth/me
Get current user information (requires authentication).

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "weight": 70.5,
      "height": 175,
      "age": 25,
      "gender": "MALE",
      "activityLevel": "MODERATELY_ACTIVE",
      "fitnessGoal": "MUSCLE_GAIN"
    }
  }
}
```

#### PUT /api/auth/profile
Update user profile (requires authentication).

**Request Body:**
```json
{
  "name": "John Updated",
  "weight": 72.0,
  "height": 175,
  "age": 26,
  "gender": "MALE",
  "activityLevel": "VERY_ACTIVE",
  "fitnessGoal": "STRENGTH"
}
```

### Exercises

#### GET /api/exercises
Get all exercises with optional filters.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 20)
- `search` (string): Search by name or description
- `muscleGroup` (string): Filter by muscle group
- `equipment` (string): Filter by equipment
- `difficulty` (string): Filter by difficulty level
- `category` (string): Filter by exercise category
- `sortBy` (string): Sort by field (default: name)
- `sortOrder` (string): Sort order (asc|desc, default: asc)

**Response:**
```json
{
  "success": true,
  "data": {
    "exercises": [
      {
        "id": "exercise_id",
        "name": "Push-ups",
        "description": "Classic bodyweight chest exercise",
        "muscleGroup": "CHEST",
        "equipment": "BODYWEIGHT",
        "difficulty": "BEGINNER",
        "category": "STRENGTH",
        "videoUrl": "https://example.com/video.mp4",
        "imageUrl": "https://example.com/image.jpg",
        "createdAt": "2023-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

#### GET /api/exercises/:id
Get exercise details by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "exercise": {
      "id": "exercise_id",
      "name": "Push-ups",
      "description": "Classic bodyweight chest exercise",
      "instructions": [
        "Start in a plank position",
        "Lower your body until chest nearly touches floor",
        "Push back up to starting position"
      ],
      "tips": [
        "Keep your body in a straight line",
        "Don't let your hips sag"
      ],
      "muscleGroup": "CHEST",
      "equipment": "BODYWEIGHT",
      "difficulty": "BEGINNER",
      "category": "STRENGTH",
      "videoUrl": "https://example.com/video.mp4",
      "imageUrl": "https://example.com/image.jpg",
      "favoritesCount": 150
    }
  }
}
```

#### POST /api/exercises/:id/favorite
Toggle exercise as favorite (requires authentication).

**Response:**
```json
{
  "success": true,
  "data": {
    "isFavorited": true
  },
  "message": "Exercise added to favorites"
}
```

#### GET /api/exercises/favorites/my
Get user's favorite exercises (requires authentication).

**Response:**
```json
{
  "success": true,
  "data": {
    "exercises": [
      {
        "id": "exercise_id",
        "name": "Push-ups",
        "muscleGroup": "CHEST",
        "difficulty": "BEGINNER"
      }
    ]
  }
}
```

### Workout Plans

#### GET /api/workout-plans
Get all workout plans with optional filters.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 12)
- `search` (string): Search by name or description
- `level` (string): Filter by difficulty level
- `goal` (string): Filter by fitness goal
- `duration` (number): Filter by duration in weeks

**Response:**
```json
{
  "success": true,
  "data": {
    "workoutPlans": [
      {
        "id": "plan_id",
        "name": "Beginner Full Body",
        "description": "Perfect for beginners",
        "level": "BEGINNER",
        "goal": "GENERAL_FITNESS",
        "duration": 8,
        "frequency": 3,
        "exerciseCount": 12,
        "userCount": 150
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 12,
      "total": 50,
      "totalPages": 5
    }
  }
}
```

#### GET /api/workout-plans/:id
Get workout plan details by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "workoutPlan": {
      "id": "plan_id",
      "name": "Beginner Full Body",
      "description": "Perfect for beginners",
      "level": "BEGINNER",
      "goal": "GENERAL_FITNESS",
      "duration": 8,
      "frequency": 3,
      "exercisesByDay": {
        "1": [
          {
            "id": "plan_exercise_id",
            "exercise": {
              "id": "exercise_id",
              "name": "Push-ups",
              "muscleGroup": "CHEST"
            },
            "order": 1,
            "sets": 3,
            "reps": "8-12",
            "restTime": 60
          }
        ]
      },
      "userCount": 150
    }
  }
}
```

#### POST /api/workout-plans/:id/start
Start a workout plan (requires authentication).

**Response:**
```json
{
  "success": true,
  "data": {
    "userWorkoutPlan": {
      "id": "user_plan_id",
      "startDate": "2023-01-01T00:00:00.000Z",
      "isActive": true,
      "progress": 0,
      "workoutPlan": {
        "id": "plan_id",
        "name": "Beginner Full Body"
      }
    }
  },
  "message": "Workout plan started successfully"
}
```

#### GET /api/workout-plans/user/my-plans
Get user's workout plans (requires authentication).

**Response:**
```json
{
  "success": true,
  "data": {
    "userWorkoutPlans": [
      {
        "id": "user_plan_id",
        "startDate": "2023-01-01T00:00:00.000Z",
        "isActive": true,
        "progress": 25,
        "workoutPlan": {
          "id": "plan_id",
          "name": "Beginner Full Body",
          "level": "BEGINNER"
        }
      }
    ]
  }
}
```

### User Workout Logs

#### POST /api/users/workout-logs
Log a workout session (requires authentication).

**Request Body:**
```json
{
  "exerciseId": "exercise_id",
  "date": "2023-01-01T10:00:00.000Z",
  "sets": 3,
  "reps": [10, 8, 8],
  "weight": [50, 50, 45],
  "duration": 300,
  "notes": "Felt strong today"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "workoutLog": {
      "id": "log_id",
      "date": "2023-01-01T10:00:00.000Z",
      "sets": 3,
      "reps": [10, 8, 8],
      "weight": [50, 50, 45],
      "exercise": {
        "id": "exercise_id",
        "name": "Bench Press",
        "muscleGroup": "CHEST"
      }
    }
  },
  "message": "Workout logged successfully"
}
```

#### GET /api/users/workout-logs
Get user's workout logs (requires authentication).

**Query Parameters:**
- `page` (number): Page number
- `limit` (number): Items per page
- `startDate` (string): Filter from date (ISO string)
- `endDate` (string): Filter to date (ISO string)
- `exerciseId` (string): Filter by exercise

**Response:**
```json
{
  "success": true,
  "data": {
    "workoutLogs": [
      {
        "id": "log_id",
        "date": "2023-01-01T10:00:00.000Z",
        "sets": 3,
        "reps": [10, 8, 8],
        "weight": [50, 50, 45],
        "exercise": {
          "name": "Bench Press",
          "muscleGroup": "CHEST"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 50
    }
  }
}
```

#### GET /api/users/workout-stats
Get user's workout statistics (requires authentication).

**Query Parameters:**
- `startDate` (string): Filter from date
- `endDate` (string): Filter to date

**Response:**
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalWorkouts": 25,
      "totalSets": 150,
      "totalReps": 1200,
      "totalWeight": 15000
    },
    "muscleGroupBreakdown": [
      {
        "muscleGroup": "CHEST",
        "count": 10
      }
    ],
    "recentActivity": [
      {
        "id": "log_id",
        "date": "2023-01-01T10:00:00.000Z",
        "exercise": {
          "name": "Push-ups",
          "muscleGroup": "CHEST"
        }
      }
    ]
  }
}
```

### Nutrition Tools

#### POST /api/nutrition/calculate-calories
Calculate daily calorie requirements.

**Request Body:**
```json
{
  "weight": 70,
  "height": 175,
  "age": 25,
  "gender": "MALE",
  "activityLevel": "MODERATELY_ACTIVE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "bmr": 1650,
    "tdee": 2200,
    "goals": {
      "maintenance": 2200,
      "muscleGain": 2500,
      "fatLoss": 1700
    },
    "recommendations": {
      "maintenance": "Maintain current weight",
      "muscleGain": "Moderate calorie surplus for muscle gain",
      "fatLoss": "Moderate calorie deficit for fat loss"
    }
  },
  "message": "Calorie calculation completed successfully"
}
```

#### POST /api/nutrition/calculate-macros
Calculate macronutrient breakdown.

**Request Body:**
```json
{
  "weight": 70,
  "height": 175,
  "age": 25,
  "gender": "MALE",
  "activityLevel": "MODERATELY_ACTIVE",
  "goal": "MUSCLE_GAIN"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "calories": {
      "bmr": 1650,
      "tdee": 2200,
      "goal": 2500
    },
    "macros": {
      "protein": {
        "grams": 156,
        "calories": 625,
        "percentage": 25
      },
      "carbs": {
        "grams": 313,
        "calories": 1250,
        "percentage": 50
      },
      "fat": {
        "grams": 69,
        "calories": 625,
        "percentage": 25
      }
    },
    "goal": "MUSCLE_GAIN",
    "recommendations": {
      "description": "Higher carbs for energy, adequate protein for muscle growth",
      "tips": [
        "Eat protein with every meal",
        "Time carbs around workouts"
      ]
    }
  }
}
```

#### POST /api/nutrition/calculate-bmi
Calculate BMI and ideal weight.

**Request Body:**
```json
{
  "weight": 70,
  "height": 175,
  "gender": "MALE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "current": {
      "weight": 70,
      "height": 175,
      "bmi": 22.9,
      "category": "Normal weight"
    },
    "ideal": {
      "weight": 72,
      "difference": -2.0,
      "status": "Below ideal weight"
    },
    "healthRanges": {
      "underweight": "< 18.5",
      "normal": "18.5 - 24.9",
      "overweight": "25.0 - 29.9",
      "obese": "≥ 30.0"
    },
    "recommendations": [
      "Maintain current healthy habits",
      "Focus on balanced nutrition"
    ]
  }
}
```

## Error Codes

| Code | Description |
|------|-------------|
| 400  | Bad Request - Invalid input data |
| 401  | Unauthorized - Invalid or missing token |
| 403  | Forbidden - Insufficient permissions |
| 404  | Not Found - Resource doesn't exist |
| 429  | Too Many Requests - Rate limit exceeded |
| 500  | Internal Server Error - Server error |

## Rate Limiting

The API implements rate limiting:
- **Window**: 15 minutes
- **Limit**: 100 requests per IP
- **Headers**: Rate limit info in response headers

## Data Validation

All endpoints use Zod schemas for request validation. Invalid data returns detailed error messages with field-specific information.

## File Uploads

Media uploads (images, videos) use Cloudinary integration:
- **Max file size**: 10MB
- **Supported formats**: JPG, PNG, GIF, MP4, WebM
- **Auto-optimization**: Quality and format optimization enabled
