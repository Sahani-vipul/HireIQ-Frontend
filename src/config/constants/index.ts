// ==========================================
// HireIQ — App Constants
// ==========================================

export const APP_NAME = 'HireIQ';
export const APP_DESCRIPTION = 'AI-Powered Technical Hiring Platform';
export const APP_VERSION = '1.0.0';

// ---- Pipeline Stages ----
export const PIPELINE_STAGES = [
  { id: 'applied', label: 'Applied', color: '#6B7280' },
  { id: 'ai_screened', label: 'AI Screened', color: '#3B82F6' },
  { id: 'assessment_done', label: 'Assessment Done', color: '#8B5CF6' },
  { id: 'interviewed', label: 'Interviewed', color: '#F59E0B' },
  { id: 'decision', label: 'Decision', color: '#10B981' },
] as const;

// ---- Score Thresholds ----
export const SCORE_THRESHOLDS = {
  HIGH: 80,
  MEDIUM: 60,
  LOW: 0,
  COLORS: {
    HIGH: '#10B981',
    MEDIUM: '#F59E0B',
    LOW: '#EF4444',
  },
} as const;

// ---- Tab Warning Settings ----
export const TAB_WARNING = {
  MAX_WARNINGS: 3,
  AUTO_DISMISS: true,
} as const;

// ---- Expert Earnings ----
export const EXPERT_EARNINGS = {
  LIVE_INTERVIEW: { min: 75, max: 150 },
  ASYNC_REVIEW: { min: 25, max: 50 },
  FEEDBACK: { min: 10, max: 20 },
} as const;

// ---- Certification Pricing ----
export const CERTIFICATION_PRICING = {
  MIN: 49,
  MAX: 99,
  CURRENCY: 'USD',
} as const;

// ---- Premium Report Pricing ----
export const PREMIUM_REPORT = {
  MIN: 19,
  MAX: 29,
  CURRENCY: 'USD',
  VALIDITY_DAYS: 30,
} as const;

// ---- Integrity Sensitivity ----
export const INTEGRITY_SENSITIVITY = {
  LOW: { eyeTrackingThreshold: 5000, voiceThreshold: 3000 },
  MEDIUM: { eyeTrackingThreshold: 3000, voiceThreshold: 2000 },
  HIGH: { eyeTrackingThreshold: 1500, voiceThreshold: 1000 },
} as const;

// ---- Screening Funnel Defaults ----
export const SCREENING_FUNNEL = {
  DEFAULT_THRESHOLDS: {
    resume: 60,
    test: 70,
    interview: 65,
  },
  WEIGHTS: {
    resume: 0.25,
    test: 0.35,
    interview: 0.40,
  },
} as const;

// ---- Certification Exam ----
export const CERTIFICATION_EXAM = {
  TOTAL_QUESTIONS: 30,
  CODING_QUESTIONS: 2,
  MIN_PASSING_SCORE: 75,
  TOTAL_POSSIBLE: 100,
} as const;

// ---- Anti-Ghosting ----
export const ANTI_GHOSTING = {
  NOTIFICATION_ON_STAGE_CHANGE: true,
  FEEDBACK_ON_REJECTION: true,
  TIMELINE_DISPLAY: true,
} as const;

// ---- Subscription Plans ----
export const SUBSCRIPTION_PLANS = {
  FREE: { name: 'Free', price: 0 },
  STARTER: { name: 'Starter', price: 99 },
  PROFESSIONAL: { name: 'Professional', price: 299 },
  ENTERPRISE: { name: 'Enterprise', price: 999 },
} as const;

// ---- API Endpoints ----
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    SIGNUP: '/api/auth/signup',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
  },
  JOBS: '/api/jobs',
  CANDIDATES: '/api/candidates',
  INTERVIEWS: '/api/interviews',
  ASSESSMENTS: '/api/assessments',
  FEEDBACK: '/api/feedback',
  ANALYTICS: '/api/analytics',
  BILLING: '/api/billing',
  EXPERTS: '/api/experts',
  NOTIFICATIONS: '/api/notifications',
  INTEGRITY: '/api/integrity',
  SCREENING: '/api/screening',
} as const;

// ---- Supported Languages (for coding) ----
export const SUPPORTED_LANGUAGES = [
  'javascript', 'typescript', 'python', 'java', 'cpp', 'c', 'csharp',
  'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'scala',
  'sql', 'html', 'css', 'bash', 'powershell', 'r',
  'dart', 'lua', 'perl', 'haskell', 'elixir', 'clojure',
  'objective-c', 'assembly', 'fortran', 'cobol', 'sas',
] as const;

// ---- Interview Types ----
export const INTERVIEW_TYPES = [
  { id: 'ai_screening', label: 'AI Screening', icon: '🤖' },
  { id: 'live_coding', label: 'Live Coding', icon: '💻' },
  { id: 'async_video', label: 'Async Video', icon: '🎥' },
  { id: 'expert_interview', label: 'Expert Interview', icon: '👨‍💻' },
] as const;

// ---- User Roles ----
export const USER_ROLES = {
  COMPANY_ADMIN: 'company_admin',
  HR_MANAGER: 'hr_manager',
  VIEWER: 'viewer',
  CANDIDATE: 'candidate',
  EXPERT: 'expert',
  ADMIN: 'admin',
} as const;
