import { Router } from 'express';
import {
  getWorkoutPlans,
  getWorkoutPlanById,
  createWorkoutPlan,
  updateWorkoutPlan,
  deleteWorkoutPlan,
  startWorkoutPlan,
  getUserWorkoutPlans,
} from '@/controllers/workoutPlanController';
import { authenticate, requireAdmin } from '@/middleware/auth';
import { upload } from '@/config/cloudinary';

const router = Router();

// Public routes
router.get('/', getWorkoutPlans);
router.get('/:id', getWorkoutPlanById);

// Protected routes
router.post('/:id/start', authenticate, startWorkoutPlan);
router.get('/user/my-plans', authenticate, getUserWorkoutPlans);

// Admin routes
router.post('/', authenticate, requireAdmin, upload.single('image'), createWorkoutPlan);
router.put('/:id', authenticate, requireAdmin, updateWorkoutPlan);
router.delete('/:id', authenticate, requireAdmin, deleteWorkoutPlan);

export default router;
