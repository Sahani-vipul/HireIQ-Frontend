import { createBrowserRouter } from 'react-router-dom';

// Layouts
import CompanyLayout from '../layouts/CompanyLayout';
import CandidateLayout from '../layouts/CandidateLayout';
import ExpertLayout from '../layouts/ExpertLayout';
import AdminLayout from '../layouts/AdminLayout';
import AuthLayout from '../layouts/AuthLayout';
import PublicLayout from '../layouts/PublicLayout';

// Guards
import AuthGuard from '../guards/AuthGuard';
import RoleGuard from '../guards/RoleGuard';

export const router = createBrowserRouter([
  // Public Routes
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <div>Home</div> },
      { path: 'about', element: <div>About</div> },
      { path: 'pricing', element: <div>Pricing</div> },
      { path: 'blog', element: <div>Blog</div> },
    ],
  },

  // Auth Routes
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <div>Login</div> },
      { path: 'signup', element: <div>Signup</div> },
      { path: 'forgot-password', element: <div>Forgot Password</div> },
      { path: 'reset-password', element: <div>Reset Password</div> },
      { path: 'verify-email', element: <div>Verify Email</div> },
    ],
  },

  // Company Routes (B2B)
  {
    path: '/company',
    element: (
      <AuthGuard>
        <RoleGuard roles={['company_admin', 'hr_manager', 'viewer']}>
          <CompanyLayout />
        </RoleGuard>
      </AuthGuard>
    ),
    children: [
      { index: true, element: <div>Company Dashboard</div> },

      // 1.1 Auth & Onboarding
      { path: 'onboarding', element: <div>Onboarding Wizard</div> },

      // 1.2 Job Management
      { path: 'jobs', element: <div>Job List</div> },
      { path: 'jobs/new', element: <div>Create Job</div> },
      { path: 'jobs/:jobId', element: <div>Job Detail</div> },
      { path: 'jobs/:jobId/edit', element: <div>Edit Job</div> },
      { path: 'jobs/:jobId/applicants', element: <div>Job Applicants</div> },

      // 1.3 Candidate Pipeline (Kanban)
      { path: 'pipeline', element: <div>Pipeline Kanban</div> },
      { path: 'pipeline/:jobId', element: <div>Pipeline for Job</div> },

      // 1.4 Candidate Profile
      { path: 'candidates/:candidateId', element: <div>Candidate Profile</div> },
      { path: 'candidates/:candidateId/compare', element: <div>Compare Candidates</div> },

      // 1.5 Interview Builder
      { path: 'interview-builder', element: <div>Interview Builder</div> },
      { path: 'interview-builder/templates', element: <div>Templates</div> },
      { path: 'interview-builder/questions', element: <div>Question Library</div> },
      { path: 'interview-builder/rubrics', element: <div>Rubric Editor</div> },
      { path: 'interview-builder/:interviewId/preview', element: <div>Interview Preview</div> },

      // 1.6 Live Coding Interview
      { path: 'live-interview/:interviewId', element: <div>Live Coding Interview</div> },

      // 1.7 Analytics & Reporting
      { path: 'analytics', element: <div>Analytics Dashboard</div> },
      { path: 'analytics/funnel', element: <div>Funnel Analytics</div> },
      { path: 'analytics/scores', element: <div>Score Distribution</div> },
      { path: 'analytics/cost', element: <div>Cost Calculator</div> },
      { path: 'analytics/integrity', element: <div>Integrity Analytics</div> },

      // 1.8 Settings & Integrations
      { path: 'settings', element: <div>Settings</div> },
      { path: 'settings/profile', element: <div>Company Profile</div> },
      { path: 'settings/team', element: <div>Team Management</div> },
      { path: 'settings/ats', element: <div>ATS Integration</div> },
      { path: 'settings/email-templates', element: <div>Email Templates</div> },
      { path: 'settings/billing', element: <div>Billing</div> },
      { path: 'settings/api', element: <div>API Keys & Webhooks</div> },
      { path: 'settings/integrity', element: <div>Integrity Settings</div> },
    ],
  },

  // Candidate Routes (B2C)
  {
    path: '/candidate',
    element: <CandidateLayout />,
    children: [
      { index: true, element: <div>Candidate Dashboard</div> },

      // 2.1 Auth
      { path: 'profile', element: <div>Candidate Profile</div> },

      // 2.2 Application & Invitation
      { path: 'apply/:token', element: <div>Application Form</div> },
      { path: 'apply/:token/checklist', element: <div>Pre-Interview Checklist</div> },

      // 2.3 AI Interview
      { path: 'interview/:interviewId', element: <div>AI Interview</div> },
      { path: 'interview/:interviewId/thank-you', element: <div>Thank You</div> },

      // 2.4 Technical Assessment
      { path: 'assessment/:assessmentId', element: <div>Technical Assessment</div> },

      // 2.5 Feedback Report
      { path: 'feedback/:reportId', element: <div>Feedback Report</div> },
      { path: 'feedback/:reportId/premium', element: <div>Premium Report</div> },

      // 2.6 Application Tracker
      { path: 'applications', element: <div>Application Tracker</div> },
      { path: 'applications/:appId', element: <div>Application Detail</div> },

      // 2.7 Practice Mode
      { path: 'practice', element: <div>Practice Hub</div> },
      { path: 'practice/mock-interview', element: <div>Mock Interview</div> },
      { path: 'practice/mock-interview/:type', element: <div>Mock Interview Session</div> },
      { path: 'practice/challenges', element: <div>Coding Challenges</div> },
      { path: 'practice/leaderboard', element: <div>Leaderboard</div> },

      // 2.8 Certifications
      { path: 'certifications', element: <div>Certification Catalog</div> },
      { path: 'certifications/:certId', element: <div>Certification Detail</div> },
      { path: 'certifications/:certId/exam', element: <div>Certification Exam</div> },
      { path: 'certifications/my', element: <div>My Certifications</div> },
    ],
  },

  // Expert Routes
  {
    path: '/expert',
    element: (
      <AuthGuard>
        <RoleGuard roles={['expert']}>
          <ExpertLayout />
        </RoleGuard>
      </AuthGuard>
    ),
    children: [
      { index: true, element: <div>Expert Dashboard</div> },

      // 3.1 Application & Vetting
      { path: 'apply', element: <div>Expert Application</div> },
      { path: 'vetting', element: <div>Vetting Process</div> },

      // 3.2 Expert Dashboard
      { path: 'interviews', element: <div>Upcoming Interviews</div> },
      { path: 'availability', element: <div>Availability Calendar</div> },
      { path: 'earnings', element: <div>Earnings Tracker</div> },
      { path: 'performance', element: <div>Performance Metrics</div> },

      // 3.3 Async Review
      { path: 'review', element: <div>Async Review Queue</div> },
      { path: 'review/:reviewId', element: <div>Review Session</div> },
    ],
  },

  // Admin Routes
  {
    path: '/admin',
    element: (
      <AuthGuard>
        <RoleGuard roles={['admin']}>
          <AdminLayout />
        </RoleGuard>
      </AuthGuard>
    ),
    children: [
      { index: true, element: <div>Admin Dashboard</div> },

      // 4.1 Company Management
      { path: 'companies', element: <div>Company Management</div> },
      { path: 'companies/:companyId', element: <div>Company Detail</div> },

      // 4.2 User Management
      { path: 'users', element: <div>User Management</div> },
      { path: 'users/:userId', element: <div>User Detail</div> },

      // 4.3 Expert Management
      { path: 'experts', element: <div>Expert Management</div> },
      { path: 'experts/applications', element: <div>Expert Application Queue</div> },
      { path: 'experts/performance', element: <div>Expert Performance</div> },
      { path: 'experts/payouts', element: <div>Expert Payouts</div> },
      { path: 'experts/feedback-approval', element: <div>Feedback Approval Queue</div> },

      // 4.4 AI / Interview Monitoring
      { path: 'monitoring', element: <div>Live Interview Monitor</div> },
      { path: 'monitoring/:interviewId', element: <div>Interview Detail</div> },
      { path: 'monitoring/bias', element: <div>Bias Queue</div> },
      { path: 'monitoring/high-risk', element: <div>High Risk Queue</div> },
      { path: 'monitoring/dismissed', element: <div>Dismissed Interviews</div> },
      { path: 'monitoring/misuse', element: <div>Misuse Detection</div> },

      // 4.5 Billing & Revenue
      { path: 'billing', element: <div>Billing Dashboard</div> },
      { path: 'billing/subscriptions', element: <div>Subscriptions</div> },
      { path: 'billing/refunds', element: <div>Refunds</div> },
      { path: 'billing/coupons', element: <div>Coupons</div> },
      { path: 'billing/invoices', element: <div>Invoices</div> },

      // 4.6 Content & Question Library
      { path: 'content', element: <div>Content Management</div> },
      { path: 'content/questions', element: <div>Question Bank</div> },
      { path: 'content/certifications', element: <div>Certification Management</div> },
      { path: 'content/learning', element: <div>Learning Resources</div> },
      { path: 'content/blog', element: <div>Blog Publisher</div> },

      // 4.7 Internal Analytics
      { path: 'analytics', element: <div>Platform Analytics</div> },
      { path: 'analytics/model-performance', element: <div>Model Performance</div> },
      { path: 'analytics/system-health', element: <div>System Health</div> },
    ],
  },

  // Candidate App Routes (Mobile + Web)
  {
    path: '/app',
    element: <CandidateLayout />,
    children: [
      { index: true, element: <div>Candidate App Home</div> },

      // 7.1 Real-Time Status Tracker
      { path: 'status', element: <div>Status Tracker</div> },
      { path: 'status/:appId', element: <div>Application Status</div> },

      // 7.2 Smart Notifications
      { path: 'notifications', element: <div>Notifications</div> },

      // 7.3 Next-Step Guidance
      { path: 'next-step/:appId', element: <div>Next Step</div> },

      // 7.4 Feedback Report Access
      { path: 'feedback', element: <div>Feedback Reports</div> },

      // 7.5 Candidate-Gives-Feedback
      { path: 'feedback/give/:companyId', element: <div>Give Feedback</div> },

      // 7.6 Anti-Ghosting
      { path: 'anti-ghosting', element: <div>No-Ghosting Promise</div> },
    ],
  },
]);
