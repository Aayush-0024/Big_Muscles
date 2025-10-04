import { Router } from 'express';
import {
  calculateCalories,
  calculateMacronutrients,
  calculateBMIAndIdealWeight,
  getWaterIntakeRecommendation,
} from '@/controllers/nutritionController';

const router = Router();

// All nutrition routes are public
router.post('/calculate-calories', calculateCalories);
router.post('/calculate-macros', calculateMacronutrients);
router.post('/calculate-bmi', calculateBMIAndIdealWeight);
router.post('/water-intake', getWaterIntakeRecommendation);

export default router;
