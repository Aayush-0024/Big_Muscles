import { Router } from 'express';
import {
  logWorkout,
  getWorkoutLogs,
  getWorkoutStats,
  deleteWorkoutLog,
} from '@/controllers/userController';
import { authenticate } from '@/middleware/auth';

const router = Router();

// All user routes require authentication
router.use(authenticate);

// Workout logging routes
router.post('/workout-logs', logWorkout);
router.get('/workout-logs', getWorkoutLogs);
router.get('/workout-stats', getWorkoutStats);
router.delete('/workout-logs/:id', deleteWorkoutLog);

export default router;
