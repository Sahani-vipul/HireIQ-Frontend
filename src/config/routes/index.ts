// ==========================================
// HireIQ — Route Constants
// ==========================================

export const ROUTES = {
  // Public
  HOME: '/',
  ABOUT: '/about',
  PRICING: '/pricing',
  BLOG: '/blog',

  // Auth
  AUTH: {
    BASE: '/auth',
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
  },

  // Company (B2B)
  COMPANY: {
    BASE: '/company',
    DASHBOARD: '/company',
    ONBOARDING: '/company/onboarding',
    JOBS: {
      LIST: '/company/jobs',
      CREATE: '/company/jobs/new',
      DETAIL: (id: string) => `/company/jobs/${id}`,
      EDIT: (id: string) => `/company/jobs/${id}/edit`,
      APPLICANTS: (id: string) => `/company/jobs/${id}/applicants`,
    },
    PIPELINE: {
      LIST: '/company/pipeline',
      BY_JOB: (jobId: string) => `/company/pipeline/${jobId}`,
    },
    CANDIDATE: {
      PROFILE: (id: string) => `/company/candidates/${id}`,
      COMPARE: (id: string) => `/company/candidates/${id}/compare`,
    },
    INTERVIEW_BUILDER: {
      BASE: '/company/interview-builder',
      TEMPLATES: '/company/interview-builder/templates',
      QUESTIONS: '/company/interview-builder/questions',
      RUBRICS: '/company/interview-builder/rubrics',
      PREVIEW: (id: string) => `/company/interview-builder/${id}/preview`,
    },
    LIVE_INTERVIEW: (id: string) => `/company/live-interview/${id}`,
    ANALYTICS: {
      BASE: '/company/analytics',
      FUNNEL: '/company/analytics/funnel',
      SCORES: '/company/analytics/scores',
      COST: '/company/analytics/cost',
      INTEGRITY: '/company/analytics/integrity',
    },
    SETTINGS: {
      BASE: '/company/settings',
      PROFILE: '/company/settings/profile',
      TEAM: '/company/settings/team',
      ATS: '/company/settings/ats',
      EMAIL_TEMPLATES: '/company/settings/email-templates',
      BILLING: '/company/settings/billing',
      API: '/company/settings/api',
      INTEGRITY: '/company/settings/integrity',
    },
  },

  // Candidate (B2C)
  CANDIDATE: {
    BASE: '/candidate',
    DASHBOARD: '/candidate',
    PROFILE: '/candidate/profile',
    APPLY: (token: string) => `/candidate/apply/${token}`,
    CHECKLIST: (token: string) => `/candidate/apply/${token}/checklist`,
    INTERVIEW: (id: string) => `/candidate/interview/${id}`,
    THANK_YOU: (id: string) => `/candidate/interview/${id}/thank-you`,
    ASSESSMENT: (id: string) => `/candidate/assessment/${id}`,
    FEEDBACK: {
      REPORT: (id: string) => `/candidate/feedback/${id}`,
      PREMIUM: (id: string) => `/candidate/feedback/${id}/premium`,
    },
    APPLICATIONS: {
      LIST: '/candidate/applications',
      DETAIL: (id: string) => `/candidate/applications/${id}`,
    },
    PRACTICE: {
      BASE: '/candidate/practice',
      MOCK: '/candidate/practice/mock-interview',
      MOCK_TYPE: (type: string) => `/candidate/practice/mock-interview/${type}`,
      CHALLENGES: '/candidate/practice/challenges',
      LEADERBOARD: '/candidate/practice/leaderboard',
    },
    CERTIFICATIONS: {
      CATALOG: '/candidate/certifications',
      DETAIL: (id: string) => `/candidate/certifications/${id}`,
      EXAM: (id: string) => `/candidate/certifications/${id}/exam`,
      MY: '/candidate/certifications/my',
    },
  },

  // Expert
  EXPERT: {
    BASE: '/expert',
    DASHBOARD: '/expert',
    APPLY: '/expert/apply',
    VETTING: '/expert/vetting',
    INTERVIEWS: '/expert/interviews',
    AVAILABILITY: '/expert/availability',
    EARNINGS: '/expert/earnings',
    PERFORMANCE: '/expert/performance',
    REVIEW: {
      QUEUE: '/expert/review',
      SESSION: (id: string) => `/expert/review/${id}`,
    },
  },

  // Admin
  ADMIN: {
    BASE: '/admin',
    DASHBOARD: '/admin',
    COMPANIES: {
      LIST: '/admin/companies',
      DETAIL: (id: string) => `/admin/companies/${id}`,
    },
    USERS: {
      LIST: '/admin/users',
      DETAIL: (id: string) => `/admin/users/${id}`,
    },
    EXPERTS: {
      LIST: '/admin/experts',
      APPLICATIONS: '/admin/experts/applications',
      PERFORMANCE: '/admin/experts/performance',
      PAYOUTS: '/admin/experts/payouts',
      FEEDBACK_APPROVAL: '/admin/experts/feedback-approval',
    },
    MONITORING: {
      BASE: '/admin/monitoring',
      INTERVIEW: (id: string) => `/admin/monitoring/${id}`,
      BIAS: '/admin/monitoring/bias',
      HIGH_RISK: '/admin/monitoring/high-risk',
      DISMISSED: '/admin/monitoring/dismissed',
      MISUSE: '/admin/monitoring/misuse',
    },
    BILLING: {
      BASE: '/admin/billing',
      SUBSCRIPTIONS: '/admin/billing/subscriptions',
      REFUNDS: '/admin/billing/refunds',
      COUPONS: '/admin/billing/coupons',
      INVOICES: '/admin/billing/invoices',
    },
    CONTENT: {
      BASE: '/admin/content',
      QUESTIONS: '/admin/content/questions',
      CERTIFICATIONS: '/admin/content/certifications',
      LEARNING: '/admin/content/learning',
      BLOG: '/admin/content/blog',
    },
    ANALYTICS: {
      BASE: '/admin/analytics',
      MODEL_PERFORMANCE: '/admin/analytics/model-performance',
      SYSTEM_HEALTH: '/admin/analytics/system-health',
    },
  },

  // Candidate App (Mobile + Web)
  APP: {
    BASE: '/app',
    HOME: '/app',
    STATUS: {
      BASE: '/app/status',
      DETAIL: (id: string) => `/app/status/${id}`,
    },
    NOTIFICATIONS: '/app/notifications',
    NEXT_STEP: (appId: string) => `/app/next-step/${appId}`,
    FEEDBACK: {
      BASE: '/app/feedback',
      GIVE: (companyId: string) => `/app/feedback/give/${companyId}`,
    },
    ANTI_GHOSTING: '/app/anti-ghosting',
  },
} as const;
