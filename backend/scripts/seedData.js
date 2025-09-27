const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Skill = require('../models/Skill');
const Task = require('../models/Task');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Skill.deleteMany({});
    await Task.deleteMany({});

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const basicUser = await User.create({
      name: 'Alex Johnson',
      email: 'alex@example.com',
      password: hashedPassword,
      age: 24,
      ageGroup: 'Youth',
      userType: 'basic',
      thriveScore: {
        physical: 75,
        mental: 68,
        emotional: 80,
        sexual: 65,
        practical: 72,
        overall: 72
      },
      streak: 7
    });

    const professional = await User.create({
      name: 'Dr. Sarah Wilson',
      email: 'sarah@example.com',
      password: hashedPassword,
      age: 34,
      ageGroup: 'Adults',
      userType: 'professional',
      competenceScore: 85
    });

    // Create sample skills
    const skills = [
      {
        name: 'Build Resilience',
        category: 'mental',
        description: 'Learn to bounce back from challenges and build emotional strength',
        difficulty: 'beginner',
        isPremium: false,
        lessons: [
          {
            title: 'Understanding Resilience',
            content: 'What resilience means and why it matters',
            type: 'text',
            duration: 10,
            order: 1
          },
          {
            title: 'Building Your Support Network',
            content: 'How to create strong relationships that help you thrive',
            type: 'interactive',
            duration: 15,
            order: 2
          }
        ]
      },
      {
        name: 'Understand My Body',
        category: 'physical',
        description: 'Learn about your physical health and how to optimize it',
        difficulty: 'beginner',
        isPremium: false,
        lessons: [
          {
            title: 'Body Basics',
            content: 'Understanding your body systems',
            type: 'text',
            duration: 12,
            order: 1
          }
        ]
      },
      {
        name: 'Financial Health',
        category: 'practical',
        description: 'Master your money and build financial wellness',
        difficulty: 'intermediate',
        isPremium: true,
        lessons: [
          {
            title: 'Budgeting Basics',
            content: 'How to create and stick to a budget',
            type: 'interactive',
            duration: 20,
            order: 1
          }
        ]
      },
      {
        name: 'Emotional Intelligence',
        category: 'emotional',
        description: 'Develop your ability to understand and manage emotions',
        difficulty: 'intermediate',
        isPremium: true,
        lessons: []
      },
      {
        name: 'Relationship Wellness',
        category: 'sexual',
        description: 'Build healthy, fulfilling relationships',
        difficulty: 'intermediate',
        isPremium: true,
        lessons: []
      }
    ];

    const createdSkills = await Skill.insertMany(skills);

    // Create sample tasks
    const tasks = [
      {
        userId: basicUser._id,
        title: '5-minute breathing exercise',
        description: 'Practice mindful breathing to reduce stress',
        category: 'mental',
        type: 'daily',
        points: 10,
        priority: 1
      },
      {
        userId: basicUser._id,
        title: 'Log your meals',
        description: 'Track what you eat to build awareness',
        category: 'physical',
        type: 'daily',
        points: 10,
        priority: 2,
        completed: true,
        completedAt: new Date()
      },
      {
        userId: basicUser._id,
        title: 'Journal about your day',
        description: 'Reflect on your experiences and emotions',
        category: 'emotional',
        type: 'daily',
        points: 15,
        priority: 1
      },
      {
        userId: basicUser._id,
        title: 'Review your budget',
        description: 'Check your spending and financial goals',
        category: 'practical',
        type: 'daily',
        points: 20,
        priority: 3
      }
    ];

    await Task.insertMany(tasks);

    // Add skill progress to user
    await User.findByIdAndUpdate(basicUser._id, {
      skillTrees: [
        { skillId: createdSkills[0]._id, progress: 65 },
        { skillId: createdSkills[1]._id, progress: 40 }
      ]
    });

    console.log('✅ Seed data created successfully!');
    console.log('👤 Basic User: alex@example.com / password123');
    console.log('👩‍⚕️ Professional: sarah@example.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
