// ==========================================
// HireIQ — Global Type Definitions
// ==========================================

// ---- User Types ----
export type UserRole = 'company_admin' | 'hr_manager' | 'viewer' | 'candidate' | 'expert' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Company extends User {
  companyName: string;
  logo?: string;
  website?: string;
  size: string;
  industry: string;
  timezone: string;
  plan: SubscriptionPlan;
  mrr: number;
}

export interface Candidate extends User {
  role: string;
  skills: string[];
  experience: number;
  linkedIn?: string;
  github?: string;
  portfolio?: string;
  resumeUrl?: string;
}

export interface Expert extends User {
  specializations: string[];
  rating: number;
  totalInterviews: number;
  earnings: number;
  status: 'pending' | 'approved' | 'suspended';
}

// ---- Auth Types ----
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (token: string, password: string) => Promise<void>;
}

export interface SignupData {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// ---- Job Types ----
export type JobStatus = 'draft' | 'active' | 'paused' | 'closed';
export type JobType = 'full_time' | 'part_time' | 'contract' | 'internship';
export type Seniority = 'junior' | 'mid' | 'senior' | 'lead' | 'director';
export type InterviewType = 'ai_screening' | 'live_coding' | 'async_video' | 'expert_interview';

export interface Job {
  id: string;
  companyId: string;
  title: string;
  department: string;
  location: string;
  type: JobType;
  salary?: { min: number; max: number; currency: string };
  skills: string[];
  description: string;
  seniority: Seniority;
  interviewTypes: InterviewType[];
  status: JobStatus;
  applicationLink: string;
  createdAt: string;
  updatedAt: string;
}

// ---- Candidate Pipeline Types ----
export type PipelineStage = 'applied' | 'ai_screened' | 'assessment_done' | 'interviewed' | 'decision';

export interface CandidatePipelineEntry {
  id: string;
  candidateId: string;
  jobId: string;
  stage: PipelineStage;
  score: number;
  riskLevel: 'low' | 'medium' | 'high';
  daysInStage: number;
  appliedAt: string;
  updatedAt: string;
}

// ---- Interview Types ----
export type Difficulty = 'easy' | 'medium' | 'hard' | 'adaptive';

export interface Interview {
  id: string;
  jobId: string;
  title: string;
  type: InterviewType;
  questions: Question[];
  rubric: Rubric;
  difficulty: Difficulty;
  timeLimit: number; // minutes
  integritySettings: IntegritySettings;
  createdAt: string;
}

export interface Question {
  id: string;
  text: string;
  type: 'technical' | 'behavioral' | 'situational' | 'coding';
  difficulty: Difficulty;
  timeLimit: number; // seconds
  rubric: QuestionRubric;
  modelAnswer?: string;
  skillTags: string[];
}

export interface Rubric {
  dimensions: RubricDimension[];
  weights: Record<string, number>;
}

export interface RubricDimension {
  id: string;
  name: string;
  description: string;
  weight: number;
  maxScore: number;
}

export interface QuestionRubric {
  criteria: string[];
  maxScore: number;
}

// ---- Score Types ----
export interface ScoreBreakdown {
  overall: number;
  dimensions: {
    technical: number;
    communication: number;
    problemSolving: number;
    cultureFit: number;
    leadership: number;
    innovation: number;
  };
  confidence: number;
  evidence: ScoreEvidence[];
}

export interface ScoreEvidence {
  dimension: string;
  score: number;
  explanation: string;
  transcriptQuote: string;
  timestamp: number;
}

// ---- Integrity Types ----
export type RiskLevel = 'low' | 'medium' | 'high';

export interface IntegrityEvent {
  id: string;
  interviewId: string;
  candidateId: string;
  type: IntegrityEventType;
  severity: RiskLevel;
  timestamp: number;
  description: string;
  metadata: Record<string, unknown>;
}

export type IntegrityEventType =
  | 'eye_movement'
  | 'double_voice'
  | 'background_person'
  | 'face_absent'
  | 'face_multiple'
  | 'tab_switch'
  | 'copy_paste'
  | 'right_click'
  | 'dev_tools'
  | 'candidate_absent'
  | 'background_noise';

export interface IntegritySettings {
  eyeTracking: boolean;
  voiceDetection: boolean;
  faceDetection: boolean;
  tabMonitoring: boolean;
  copyPasteBlock: boolean;
  sensitivity: 'low' | 'medium' | 'high';
}

export interface RiskScore {
  overall: RiskLevel;
  score: number;
  events: IntegrityEvent[];
  confidence: number;
}

// ---- Feedback Types ----
export interface FeedbackReport {
  id: string;
  candidateId: string;
  interviewId: string;
  jobId: string;
  scoreBreakdown: ScoreBreakdown;
  strengths: string[];
  improvements: string[];
  learningResources: LearningResource[];
  generatedAt: string;
  isPremium: boolean;
}

export interface LearningResource {
  title: string;
  url: string;
  type: 'course' | 'article' | 'video' | 'practice';
  platform: string;
}

// ---- Assessment Types ----
export interface Assessment {
  id: string;
  jobId: string;
  type: 'coding' | 'mcq' | 'aptitude' | 'mixed';
  questions: AssessmentQuestion[];
  timeLimit: number;
  passThreshold: number;
  proctored: boolean;
}

export interface AssessmentQuestion {
  id: string;
  type: 'coding' | 'mcq';
  text: string;
  options?: string[];
  testCases?: TestCase[];
  difficulty: Difficulty;
  skillTag: string;
}

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

// ---- Billing Types ----
export type SubscriptionPlan = 'free' | 'starter' | 'professional' | 'enterprise';

export interface Subscription {
  id: string;
  companyId: string;
  plan: SubscriptionPlan;
  status: 'active' | 'past_due' | 'canceled';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  mrr: number;
}

export interface Invoice {
  id: string;
  companyId: string;
  amount: number;
  currency: string;
  status: 'paid' | 'pending' | 'failed';
  createdAt: string;
  paidAt?: string;
}

// ---- API Types ----
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// ---- Analytics Types ----
export interface HiringFunnel {
  totalApplicants: number;
  resumeScreened: number;
  testPassed: number;
  aiInterviewed: number;
  shortlisted: number;
  hired: number;
  conversionRates: {
    resumeToTest: number;
    testToInterview: number;
    interviewToShortlist: number;
    shortlistToHire: number;
  };
}

export interface PlatformMetrics {
  totalCompanies: number;
  totalCandidates: number;
  totalInterviews: number;
  totalExperts: number;
  mrr: number;
  arr: number;
  dau: number;
  wau: number;
  churnRate: number;
}

// ---- Candidate App Types ----
export interface ApplicationStatus {
  appId: string;
  jobId: string;
  companyName: string;
  jobTitle: string;
  currentStage: PipelineStage;
  stages: StageStatus[];
  nextStep?: NextStep;
  lastUpdated: string;
}

export interface StageStatus {
  stage: PipelineStage;
  status: 'completed' | 'current' | 'pending';
  completedAt?: string;
  estimatedTime?: string;
}

export interface NextStep {
  type: 'interview' | 'assessment' | 'feedback';
  title: string;
  description: string;
  deadline: string;
  estimatedDuration: number;
  instructions: string[];
  checklist: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  required: boolean;
}

// ---- Notification Types ----
export type NotificationType = 'stage_change' | 'interview_scheduled' | 'feedback_ready' | 'reminder' | 'rejection' | 'offer';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data: Record<string, unknown>;
  read: boolean;
  createdAt: string;
}

// ---- Candidate Feedback (to Company) ----
export interface CandidateFeedback {
  id: string;
  candidateId: string;
  companyId: string;
  jobId: string;
  rating: number;
  communicationRating: number;
  speedRating: number;
  fairnessRating: number;
  wasGhosted: boolean;
  writtenReview?: string;
  createdAt: string;
}
