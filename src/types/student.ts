export interface StudentProfile {
  id: string;
  user_id: string;
  name: string;
  age?: number;
  grade?: string;
  school?: string;
  location?: string;
  target_exam?: string;
  parent_name?: string;
  parent_contact?: string;
  profile_image?: string;
  personality_type?: string;
  goal?: string;
  sleep_schedule?: string;
  focus_hours?: number;
  stress_management?: string;
  break_routine?: string;
  interests?: any;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface StudentDemographics {
  age?: string | number;
  city?: string;
  educationLevel?: string;
  examDate?: string;
}

export interface StudentGoal {
  id: string;
  student_id: string;
  title: string;
  description?: string;
  target_date?: string;
  progress: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface StudyPlan {
  id: string;
  student_id: string;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface MoodLog {
  id: string;
  student_id: string;
  mood: string;
  note?: string;
  created_at: string;
}

export interface OnboardingData {
  role?: string;
  examGoal?: string;
  demographics?: StudentDemographics;
  personalityType?: string;
  studyTime?: string;
  studyPace?: string;
  dailyStudyHours?: number;
  habits?: Record<string, string>;
  interests?: any;
  [key: string]: any;
} 