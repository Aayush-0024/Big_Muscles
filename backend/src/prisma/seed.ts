import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@bigmuscles.com' },
    update: {},
    create: {
      email: 'admin@bigmuscles.com',
      name: 'Admin User',
      password: hashedPassword,
      isAdmin: true,
    },
  });

  console.log('✅ Admin user created');

  // Sample exercises data
  const exercises = [
    // Chest exercises
    {
      name: 'Push-ups',
      description: 'Classic bodyweight chest exercise',
      instructions: [
        'Start in a plank position with hands slightly wider than shoulders',
        'Lower your body until chest nearly touches the floor',
        'Push back up to starting position',
        'Keep your core tight throughout the movement'
      ],
      tips: [
        'Keep your body in a straight line',
        'Don\'t let your hips sag or pike up',
        'Control the descent - don\'t drop down quickly'
      ],
      muscleGroup: 'CHEST',
      equipment: 'BODYWEIGHT',
      difficulty: 'BEGINNER',
      category: 'STRENGTH',
      isApproved: true,
    },
    {
      name: 'Barbell Bench Press',
      description: 'Fundamental chest building exercise',
      instructions: [
        'Lie flat on bench with feet planted on floor',
        'Grip barbell with hands slightly wider than shoulders',
        'Lower bar to chest with control',
        'Press bar back up to starting position'
      ],
      tips: [
        'Keep shoulder blades retracted',
        'Maintain slight arch in lower back',
        'Don\'t bounce the bar off your chest'
      ],
      muscleGroup: 'CHEST',
      equipment: 'BARBELL',
      difficulty: 'INTERMEDIATE',
      category: 'STRENGTH',
      isApproved: true,
    },
    {
      name: 'Dumbbell Flyes',
      description: 'Isolation exercise for chest development',
      instructions: [
        'Lie on bench holding dumbbells above chest',
        'Lower weights in wide arc until chest stretch is felt',
        'Bring dumbbells back together above chest',
        'Maintain slight bend in elbows throughout'
      ],
      tips: [
        'Focus on the squeeze at the top',
        'Control the weight on the way down',
        'Don\'t go too heavy - form is key'
      ],
      muscleGroup: 'CHEST',
      equipment: 'DUMBBELL',
      difficulty: 'INTERMEDIATE',
      category: 'STRENGTH',
      isApproved: true,
    },

    // Back exercises
    {
      name: 'Pull-ups',
      description: 'Compound bodyweight back exercise',
      instructions: [
        'Hang from pull-up bar with hands shoulder-width apart',
        'Pull your body up until chin clears the bar',
        'Lower yourself back down with control',
        'Repeat for desired reps'
      ],
      tips: [
        'Engage your lats and squeeze shoulder blades',
        'Don\'t swing or use momentum',
        'Full range of motion is important'
      ],
      muscleGroup: 'BACK',
      equipment: 'PULL_UP_BAR',
      difficulty: 'INTERMEDIATE',
      category: 'STRENGTH',
      isApproved: true,
    },
    {
      name: 'Deadlifts',
      description: 'King of all exercises - full body strength',
      instructions: [
        'Stand with feet hip-width apart, bar over mid-foot',
        'Bend at hips and knees to grip the bar',
        'Keep chest up and back straight',
        'Drive through heels to lift the bar up'
      ],
      tips: [
        'Keep the bar close to your body',
        'Engage your core throughout',
        'Don\'t round your back'
      ],
      muscleGroup: 'BACK',
      equipment: 'BARBELL',
      difficulty: 'ADVANCED',
      category: 'STRENGTH',
      isApproved: true,
    },
    {
      name: 'Bent-Over Rows',
      description: 'Compound exercise for back thickness',
      instructions: [
        'Bend at hips with knees slightly bent',
        'Hold barbell with overhand grip',
        'Pull bar to lower chest/upper abdomen',
        'Lower with control'
      ],
      tips: [
        'Keep your back straight',
        'Squeeze shoulder blades together',
        'Don\'t use momentum'
      ],
      muscleGroup: 'BACK',
      equipment: 'BARBELL',
      difficulty: 'INTERMEDIATE',
      category: 'STRENGTH',
      isApproved: true,
    },

    // Leg exercises
    {
      name: 'Squats',
      description: 'Fundamental lower body exercise',
      instructions: [
        'Stand with feet shoulder-width apart',
        'Lower your body as if sitting back into a chair',
        'Keep knees in line with toes',
        'Drive through heels to return to standing'
      ],
      tips: [
        'Keep your chest up and core engaged',
        'Don\'t let knees cave inward',
        'Go as deep as mobility allows'
      ],
      muscleGroup: 'QUADS',
      equipment: 'BODYWEIGHT',
      difficulty: 'BEGINNER',
      category: 'STRENGTH',
      isApproved: true,
    },
    {
      name: 'Lunges',
      description: 'Unilateral leg strengthening exercise',
      instructions: [
        'Step forward with one leg',
        'Lower hips until both knees bent at 90 degrees',
        'Push back to starting position',
        'Alternate legs or complete all reps on one side'
      ],
      tips: [
        'Keep torso upright',
        'Don\'t let front knee go past toes',
        'Control the descent'
      ],
      muscleGroup: 'QUADS',
      equipment: 'BODYWEIGHT',
      difficulty: 'BEGINNER',
      category: 'STRENGTH',
      isApproved: true,
    },

    // Shoulder exercises
    {
      name: 'Overhead Press',
      description: 'Compound shoulder strengthening exercise',
      instructions: [
        'Stand with feet shoulder-width apart',
        'Hold barbell at shoulder level',
        'Press weight straight up overhead',
        'Lower back to starting position'
      ],
      tips: [
        'Keep core tight',
        'Don\'t arch your back excessively',
        'Press in a straight line'
      ],
      muscleGroup: 'SHOULDERS',
      equipment: 'BARBELL',
      difficulty: 'INTERMEDIATE',
      category: 'STRENGTH',
      isApproved: true,
    },
    {
      name: 'Lateral Raises',
      description: 'Isolation exercise for shoulder width',
      instructions: [
        'Hold dumbbells at your sides',
        'Raise arms out to sides until parallel to floor',
        'Lower with control',
        'Keep slight bend in elbows'
      ],
      tips: [
        'Don\'t swing the weights',
        'Focus on controlled movement',
        'Stop at shoulder height'
      ],
      muscleGroup: 'SHOULDERS',
      equipment: 'DUMBBELL',
      difficulty: 'BEGINNER',
      category: 'STRENGTH',
      isApproved: true,
    },

    // Arm exercises
    {
      name: 'Bicep Curls',
      description: 'Classic bicep isolation exercise',
      instructions: [
        'Hold dumbbells with arms at sides',
        'Curl weights up toward shoulders',
        'Squeeze biceps at the top',
        'Lower with control'
      ],
      tips: [
        'Keep elbows stationary',
        'Don\'t swing or use momentum',
        'Full range of motion'
      ],
      muscleGroup: 'BICEPS',
      equipment: 'DUMBBELL',
      difficulty: 'BEGINNER',
      category: 'STRENGTH',
      isApproved: true,
    },
    {
      name: 'Tricep Dips',
      description: 'Bodyweight tricep exercise',
      instructions: [
        'Sit on edge of bench with hands beside hips',
        'Slide off bench, supporting weight with arms',
        'Lower body by bending elbows',
        'Push back up to starting position'
      ],
      tips: [
        'Keep elbows close to body',
        'Don\'t go too low if you feel shoulder strain',
        'Focus on triceps doing the work'
      ],
      muscleGroup: 'TRICEPS',
      equipment: 'BENCH',
      difficulty: 'INTERMEDIATE',
      category: 'STRENGTH',
      isApproved: true,
    },

    // Core exercises
    {
      name: 'Plank',
      description: 'Isometric core strengthening exercise',
      instructions: [
        'Start in push-up position',
        'Lower to forearms',
        'Keep body in straight line from head to heels',
        'Hold position for desired time'
      ],
      tips: [
        'Don\'t let hips sag or pike up',
        'Breathe normally',
        'Engage your core throughout'
      ],
      muscleGroup: 'CORE',
      equipment: 'BODYWEIGHT',
      difficulty: 'BEGINNER',
      category: 'STRENGTH',
      isApproved: true,
    },
    {
      name: 'Russian Twists',
      description: 'Dynamic core exercise targeting obliques',
      instructions: [
        'Sit with knees bent, feet off ground',
        'Lean back slightly, keeping back straight',
        'Rotate torso left and right',
        'Touch ground beside hips with each rotation'
      ],
      tips: [
        'Keep feet off ground for more challenge',
        'Control the rotation',
        'Breathe steadily'
      ],
      muscleGroup: 'OBLIQUES',
      equipment: 'BODYWEIGHT',
      difficulty: 'INTERMEDIATE',
      category: 'STRENGTH',
      isApproved: true,
    },

    // Cardio exercises
    {
      name: 'Burpees',
      description: 'Full body cardio and strength exercise',
      instructions: [
        'Start standing, then squat down',
        'Place hands on ground and jump feet back',
        'Do a push-up',
        'Jump feet back to squat, then jump up with arms overhead'
      ],
      tips: [
        'Land softly when jumping',
        'Modify by stepping back instead of jumping',
        'Maintain good form even when tired'
      ],
      muscleGroup: 'FULL_BODY',
      equipment: 'BODYWEIGHT',
      difficulty: 'INTERMEDIATE',
      category: 'CARDIO',
      isApproved: true,
    },
    {
      name: 'Mountain Climbers',
      description: 'High-intensity cardio exercise',
      instructions: [
        'Start in plank position',
        'Bring one knee toward chest',
        'Quickly switch legs',
        'Continue alternating at a fast pace'
      ],
      tips: [
        'Keep hips level',
        'Maintain plank position',
        'Breathe rhythmically'
      ],
      muscleGroup: 'CORE',
      equipment: 'BODYWEIGHT',
      difficulty: 'INTERMEDIATE',
      category: 'CARDIO',
      isApproved: true,
    }
  ];

  console.log('🏋️ Creating exercises...');
  
  for (const exercise of exercises) {
    const existingExercise = await prisma.exercise.findFirst({
      where: { name: exercise.name },
    });
    
    if (!existingExercise) {
      await prisma.exercise.create({
        data: exercise,
      });
    }
  }

  console.log(`✅ Created ${exercises.length} exercises`);

  // Sample workout plans
  const workoutPlans = [
    {
      name: 'Beginner Full Body Workout',
      description: 'A complete full-body workout plan perfect for beginners. Focuses on compound movements and proper form.',
      level: 'BEGINNER',
      goal: 'GENERAL_FITNESS',
      duration: 8,
      frequency: 3,
      isPublic: true,
    },
    {
      name: 'Muscle Building Split',
      description: 'Intermediate muscle building program focusing on hypertrophy and strength gains.',
      level: 'INTERMEDIATE',
      goal: 'MUSCLE_GAIN',
      duration: 12,
      frequency: 4,
      isPublic: true,
    },
    {
      name: 'Fat Loss Circuit Training',
      description: 'High-intensity circuit training designed for maximum calorie burn and fat loss.',
      level: 'INTERMEDIATE',
      goal: 'FAT_LOSS',
      duration: 6,
      frequency: 5,
      isPublic: true,
    },
    {
      name: 'Advanced Strength Program',
      description: 'Advanced strength training program for experienced lifters looking to maximize their lifts.',
      level: 'ADVANCED',
      goal: 'STRENGTH',
      duration: 16,
      frequency: 4,
      isPublic: true,
    }
  ];

  console.log('📋 Creating workout plans...');

  for (const plan of workoutPlans) {
    const existingPlan = await prisma.workoutPlan.findFirst({
      where: { name: plan.name },
    });
    
    if (!existingPlan) {
      await prisma.workoutPlan.create({
        data: plan,
      });
    }
  }

  console.log(`✅ Created ${workoutPlans.length} workout plans`);

  // Add exercises to workout plans
  const createdExercises = await prisma.exercise.findMany();
  const createdPlans = await prisma.workoutPlan.findMany();

  // Beginner Full Body Plan
  const beginnerPlan = createdPlans.find(p => p.name === 'Beginner Full Body Workout');
  if (beginnerPlan) {
    const beginnerExercises = [
      { name: 'Squats', day: 1, order: 1, sets: 3, reps: '12-15' },
      { name: 'Push-ups', day: 1, order: 2, sets: 3, reps: '8-12' },
      { name: 'Bent-Over Rows', day: 1, order: 3, sets: 3, reps: '10-12' },
      { name: 'Overhead Press', day: 1, order: 4, sets: 3, reps: '8-10' },
      { name: 'Plank', day: 1, order: 5, sets: 3, reps: '30-60 seconds', duration: 45 },
      
      { name: 'Lunges', day: 2, order: 1, sets: 3, reps: '10 each leg' },
      { name: 'Bicep Curls', day: 2, order: 2, sets: 3, reps: '12-15' },
      { name: 'Tricep Dips', day: 2, order: 3, sets: 3, reps: '8-12' },
      { name: 'Lateral Raises', day: 2, order: 4, sets: 3, reps: '12-15' },
      { name: 'Russian Twists', day: 2, order: 5, sets: 3, reps: '20' },
    ];

    for (const ex of beginnerExercises) {
      const exercise = createdExercises.find(e => e.name === ex.name);
      if (exercise) {
        await prisma.workoutPlanExercise.create({
          data: {
            workoutPlanId: beginnerPlan.id,
            exerciseId: exercise.id,
            day: ex.day,
            order: ex.order,
            sets: ex.sets,
            reps: ex.reps,
            duration: ex.duration,
            restTime: 60,
          },
        });
      }
    }
  }

  console.log('✅ Added exercises to workout plans');
  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
