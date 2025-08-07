import { useState, useEffect } from 'react';
import { 
  UserProfileType, 
  UserRole, 
  Gender, 
  SignupType, 
  StudyPace, 
  StudyPreferenceType, 
  MoodType, 
  PaymentMethod,
  BillingHistory,
  SubscriptionType
} from '@/types/user/base';
import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});

// Add request interceptor to include auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized error (token expired or invalid)
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      window.location.href = '/login';
    }
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Mock data for demonstration
const generateMockUserProfile = (role: UserRole): UserProfileType => {
  if (role === UserRole.Admin) {
    return {
      id: 'admin-123',
      name: 'Admin User',
      email: 'admin@prepzr.com',
      role: UserRole.Admin,
      bio: 'System administrator',
      phoneNumber: '+1 555-123-4567',
      recentActivity: {
        lastLogin: new Date(),
        completedTasks: 15
      }
    };
  } else {
    const mockPaymentMethods: PaymentMethod[] = [
      {
        id: 'card1',
        type: 'card',
        lastFour: '4242',
        expiryDate: '12/24',
        isDefault: true,
        cardType: 'Visa'
      },
      {
        id: 'upi1',
        type: 'upi',
        isDefault: false,
        upiId: 'user@okicici'
      }
    ];
    
    const mockBillingHistory: BillingHistory[] = [
      {
        id: 'inv1',
        date: '2023-12-01',
        amount: 999,
        status: 'paid',
        invoiceUrl: '#',
        planName: 'Pro Plan (Monthly)'
      },
      {
        id: 'inv2',
        date: '2023-11-01',
        amount: 999,
        status: 'paid',
        invoiceUrl: '#',
        planName: 'Pro Plan (Monthly)'
      }
    ];
    
    // Use the newly uploaded image
    const uploadedAvatarImage = '/lovable-uploads/ff31535f-8bfc-4b7a-aab8-46c77a8ccfed.png';
    
    return {
      id: 'student-123',
      name: 'Amit Singh',
      email: 'amit@student.com',
      role: UserRole.Student,
      signupType: SignupType.Email,
      examPreparation: 'JEE Advanced 2025',
      avatar: uploadedAvatarImage,
      bio: 'Passionate student preparing for engineering entrance exams.',
      phoneNumber: '+91 98765 43210',
      personalityType: 'Analytical learner',
      location: 'Mumbai, India',
      gender: Gender.Male,
      grade: '12th Grade',
      goals: [
        { id: 'g1', title: 'Complete Physics syllabus', targetDate: '2023-12-31', progress: 65, targetYear: '2025' },
        { id: 'g2', title: 'Score 95+ in Mock Tests', targetDate: '2023-11-30', progress: 40, targetYear: '2025' }
      ],
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      studyPreferences: {
        pace: StudyPace.Moderate,
        hoursPerDay: 4,
        preferredTimeStart: '18:00',
        preferredTimeEnd: '22:00',
        preferenceType: StudyPreferenceType.Solo
      },
      preferences: {
        studyReminders: true,
        emailNotifications: true,
        darkMode: false
      },
      recentActivity: {
        lastLogin: new Date(),
        lastStudySession: new Date(Date.now() - 86400000),
        completedTasks: 42
      },
      subscription: {
        type: 'pro_monthly',
        startDate: '2023-11-01',
        endDate: '2024-11-01',
        isActive: true,
        planType: 'pro_monthly',
        features: [
          'Unlimited Concept Cards (via Study Plan)',
          'Unlimited Flashcards',
          'Unlimited Practice Exams',
          'Create Custom Cards (via credits)',
          '2 Academic Advisor plans/month',
          'Full + Mood-Based Smart Study Plan',
          'Unlimited AI Tutor (Fair Use)',
          'Surrounding Influence',
          'Feel Good Corner'
        ],
        memberLimit: 0
      },
      studyStreak: 12,
      mood: MoodType.Motivated,
      paymentMethods: mockPaymentMethods,
      billingHistory: mockBillingHistory
    };
  }
};

export const useUserProfile = (role: UserRole = UserRole.Student) => {
  const [userProfile, setUserProfile] = useState<UserProfileType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        
        // Get user ID from localStorage
        const userId = localStorage.getItem('userId');
        const token = localStorage.getItem('token');
        
        if (!userId || !token) {
          throw new Error('Authentication required');
        }

        // Fetch student data from backend
        const response = await api.get(`/api/v1/students/${userId}`);
        console.log('API Response:', response.data);
        
        if (!response.data || typeof response.data === 'string') {
          throw new Error('Invalid response format from server');
        }

        const studentData = response.data;

        // Transform student data to match UserProfileType
        const profile: UserProfileType = {
          id: studentData.id,
          name: studentData.name,
          email: '', // This should come from auth data
          role: UserRole.Student,
          signupType: SignupType.EMAIL,
          examPreparation: studentData.target_exam || '',
          avatar: studentData.profile_image || '',
          bio: '',
          phoneNumber: '',
          personalityType: studentData.personality_type || '',
          location: studentData.location || '',
          gender: Gender.Male, // Default value, should be updated from backend
          grade: studentData.grade || '',
          goals: [], // Should be fetched separately from goals endpoint
          subjects: [], // Should be fetched from subjects endpoint
          studyPreferences: {
            pace: StudyPace.Moderate,
            hoursPerDay: studentData.focus_hours || 0,
            preferredTimeStart: '',
            preferredTimeEnd: '',
            preferenceType: StudyPreferenceType.Solo
          },
          preferences: {
            theme: 'light',
            notifications: true,
            emailAlerts: true
          },
          recentActivity: {
            lastLogin: new Date(),
            completedTasks: 0
          },
          subscription: {
            planType: 'free',
            startDate: new Date().toISOString(),
            status: 'active'
          },
          studyStreak: 0,
          mood: MoodType.NEUTRAL,
          paymentMethods: [],
          billingHistory: []
        };

        setUserProfile(profile);
        setError(null);
      } catch (err) {
        console.error('Error details:', err);
        setError(err instanceof Error ? err : new Error('Failed to fetch user profile'));
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [role]);
  
  // Function to update user profile
  const updateUserProfile = (updates: Partial<UserProfileType>) => {
    if (userProfile) {
      setUserProfile({ ...userProfile, ...updates });
    }
  };

  return { userProfile, loading, error, updateUserProfile };
};
