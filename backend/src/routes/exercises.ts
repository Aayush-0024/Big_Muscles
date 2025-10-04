import { Router } from 'express';
import {
  getExercises,
  getExerciseById,
  createExercise,
  updateExercise,
  deleteExercise,
  toggleFavorite,
  getFavoriteExercises,
} from '@/controllers/exerciseController';
import { authenticate, requireAdmin, optionalAuth } from '@/middleware/auth';
import { upload } from '@/config/cloudinary';

const router = Router();

// Public routes
router.get('/', optionalAuth, getExercises);
router.get('/:id', getExerciseById);

// Protected routes
router.get('/favorites/my', authenticate, getFavoriteExercises);
router.post('/:id/favorite', authenticate, toggleFavorite);

// Admin routes
router.post('/', authenticate, requireAdmin, upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'image', maxCount: 1 },
  { name: 'gif', maxCount: 1 },
]), createExercise);
router.put('/:id', authenticate, requireAdmin, updateExercise);
router.delete('/:id', authenticate, requireAdmin, deleteExercise);

export default router;
