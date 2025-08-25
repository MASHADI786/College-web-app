
import React from 'react';
import { Role, UserProfile, Course, Conversation } from '../App';
import DashboardPage from '../components/Dashboard';
import AccountSettingsPage from './AccountSettingsPage';

// Import all page components
// Student / Freelancer
import MyPublicPortfolioPage from './student/MyPublicPortfolioPage';
import EnrolledCoursesPage from './student/EnrolledCoursesPage';
import LearningPathsPage from './student/LearningPathsPage';
import WishlistPage from './student/WishlistPage';
import MyCreationsPage from './student/MyCreationsPage';
import AnalyticsPage from './student/AnalyticsPage';
import FindProjectsPage from './student/FindProjectsPage';
import MyApplicationsPage from './student/MyApplicationsPage';
import MyContractsPage from './student/MyContractsPage';
import BiddingHistoryPage from './student/BiddingHistoryPage';
import ClientReviewsPage from './student/ClientReviewsPage';
import PortfolioBuilderPage from './student/PortfolioBuilderPage';
import SkillAssessmentsPage from './student/SkillAssessmentsPage';
import ResumeBuilderPage from './student/ResumeBuilderPage';
import IncomeAndExpensesPage from './student/IncomeAndExpensesPage';
import InvoicesPage from './student/InvoicesPage';
import TaxAssistantPage from './student/TaxAssistantPage';
import TransactionHistoryPage from './student/TransactionHistoryPage';
import PayoutSettingsPage from './student/PayoutSettingsPage';
import BrowseEventsPage from './student/BrowseEventsPage';
import MyEventsPage from './student/MyEventsPage';
import StudyGroupsPage from './student/StudyGroupsPage';
import MentorshipPage from './student/MentorshipPage';
import CreateCoursePage from './student/CreateCoursePage';
import ManageCourseContentPage from './student/ManageCourseContentPage';
import CourseDetailsPage from './student/CourseDetailsPage';
import CheckoutPage from './student/CheckoutPage';


// College Admin
import CreateNewEventPage from './college/CreateNewEventPage';
import ManageEventsPage from './college/ManageEventsPage';
import ResourceBookingPage from './college/ResourceBookingPage';
import InterCollegeInvitesPage from './college/InterCollegeInvitesPage';
import AttendanceTrackingPage from './college/AttendanceTrackingPage';
import StudentPortfoliosPage from './college/StudentPortfoliosPage';
import SkillDirectoryPage from './college/SkillDirectoryPage';
import AnnouncementsPage from './college/AnnouncementsPage';
import AgencyPartnershipsPage from './college/AgencyPartnershipsPage';
import JobPostingsPage from './college/JobPostingsPage';
import PlacementReportsPage from './college/PlacementReportsPage';
import CourseAnalyticsPage from './college/CourseAnalyticsPage';
import EventROIReportsPage from './college/EventROIReportsPage';
import SkillGapAnalysisPage from './college/SkillGapAnalysisPage';

// Agency Partner
import PostNewJobPage from './agency/PostNewJobPage';
import ManagePostingsPage from './agency/ManagePostingsPage';
import ActiveContractsPage from './agency/ActiveContractsPage';
import ProjectTemplatesPage from './agency/ProjectTemplatesPage';
import MilestonePaymentsPage from './agency/MilestonePaymentsPage';
import TalentSearchPage from './agency/TalentSearchPage';
import SavedSearchesPage from './agency/SavedSearchesPage';
import TalentPoolsPage from './agency/TalentPoolsPage';
import InterviewSchedulerPage from './agency/InterviewSchedulerPage';
import PaymentHistoryPage from './agency/PaymentHistoryPage';
import ManageInvoicesPage from './agency/ManageInvoicesPage';
import BudgetTrackerPage from './agency/BudgetTrackerPage';
import PaymentMethodsPage from './agency/PaymentMethodsPage';
import UserManagementPage from './agency/UserManagementPage';
import CompanyProfilePage from './agency/CompanyProfilePage';

// Shared
import MessagesPage from './MessagesPage';

import { DashboardIcon } from '../components/icons/Icons';


interface ContentRouterProps {
  activePage: string;
  selectedRole: Role;
  currentUser: UserProfile;
  onUpdateUser: (updatedProfile: Omit<UserProfile, 'initials'|'id'|'role'>) => void;
  setActivePage: (page: string) => void;
  // E-commerce props
  allCourses: Course[];
  enrolledCourses: Course[];
  enrolledCourseIds: string[];
  cart: Course[];
  onAddToCart: (course: Course) => void;
  onRemoveFromCart: (courseId: string) => void;
  onPurchase: () => void;
  onViewCourseDetails: (courseId: string) => void;
  viewingCourseId: string | null;
  // Chat props
  chatData: Conversation[];
  unreadCounts: Record<string, Record<string, number>>;
  onSendMessage: (conversationId: string, text: string) => void;
  onMarkAsRead: (conversationId: string) => void;
}

// Mapping of page names to their corresponding components
const pageComponentMap: { [key: string]: React.FC<any> } = {
  // Shared
  'Messages': MessagesPage,

  // Student / Freelancer
  'My Public Portfolio': MyPublicPortfolioPage,
  'Enrolled Courses': EnrolledCoursesPage,
  'Learning Paths': LearningPathsPage,
  'Wishlist': WishlistPage,
  'My Creations': MyCreationsPage,
  'Analytics': AnalyticsPage,
  'Find Projects': FindProjectsPage,
  'My Applications': MyApplicationsPage,
  'Freelance Contracts': MyContractsPage,
  'Bidding & Auctions': BiddingHistoryPage,
  'Client Reviews': ClientReviewsPage,
  'Portfolio Builder': PortfolioBuilderPage,
  'Skill Assessments': SkillAssessmentsPage,
  'Resume Builder': ResumeBuilderPage,
  'Income & Expenses': IncomeAndExpensesPage,
  'Invoices': InvoicesPage,
  'Tax Assistant': TaxAssistantPage,
  'Transaction History': TransactionHistoryPage,
  'Payout Settings': PayoutSettingsPage,
  'Browse Events': BrowseEventsPage,
  'My Events': MyEventsPage,
  'Study Groups': StudyGroupsPage,
  'Mentorship': MentorshipPage,
  'Create Course': CreateCoursePage,
  'Manage Course Content': ManageCourseContentPage,
  'Course Details': CourseDetailsPage,
  'Checkout': CheckoutPage,

  // College Admin
  'Create New Event': CreateNewEventPage,
  'Manage Events': ManageEventsPage,
  'Resource Booking': ResourceBookingPage,
  'Inter-College Invites': InterCollegeInvitesPage,
  'Attendance Tracking': AttendanceTrackingPage,
  'Student Portfolios': StudentPortfoliosPage,
  'Skill Directory': SkillDirectoryPage,
  'Announcements': AnnouncementsPage,
  'Agency Partnerships': AgencyPartnershipsPage,
  'Job Postings': JobPostingsPage,
  'Placement Reports': PlacementReportsPage,
  'Course Analytics': CourseAnalyticsPage,
  'Event ROI Reports': EventROIReportsPage,
  'Skill Gap Analysis': SkillGapAnalysisPage,

  // Agency Partner
  'Post a New Job': PostNewJobPage,
  'Manage Postings': ManagePostingsPage,
  'Active Contracts': ActiveContractsPage,
  'Project Templates': ProjectTemplatesPage,
  'Milestone Payments': MilestonePaymentsPage,
  'Talent Search': TalentSearchPage,
  'Saved Searches': SavedSearchesPage,
  'Talent Pools': TalentPoolsPage,
  'Interview Scheduler': InterviewSchedulerPage,
  'Payment History': PaymentHistoryPage,
  'Manage Invoices': ManageInvoicesPage,
  'Budget Tracker': BudgetTrackerPage,
  'Add/Manage Payment Methods': PaymentMethodsPage,
  'User Management': UserManagementPage,
  'Company Profile': CompanyProfilePage,
};


const ContentRouter: React.FC<ContentRouterProps> = (props) => {
  const { activePage, selectedRole, currentUser, onUpdateUser, setActivePage } = props;
  
  if (activePage === 'Dashboard') {
    return <DashboardPage selectedRole={selectedRole} />;
  }

  if (activePage === 'Account Settings') {
    return <AccountSettingsPage user={currentUser} onUpdate={onUpdateUser} />;
  }
  
  if (activePage === 'Course Details') {
    const course = props.allCourses.find(c => c.id === props.viewingCourseId);
    if (course) {
      return <CourseDetailsPage course={course} onAddToCart={props.onAddToCart} cart={props.cart} enrolledCourseIds={props.enrolledCourseIds} setActivePage={setActivePage} />;
    }
  }

  const PageComponent = pageComponentMap[activePage];

  if (PageComponent) {
    const componentProps: any = { setActivePage, currentUser };

    // Add e-commerce props to relevant pages
    if (activePage === 'Learning Paths') {
      componentProps.allCourses = props.allCourses;
      componentProps.cart = props.cart;
      componentProps.enrolledCourseIds = props.enrolledCourseIds;
      componentProps.onAddToCart = props.onAddToCart;
      componentProps.onViewCourseDetails = props.onViewCourseDetails;
    }
     if (activePage === 'Enrolled Courses') {
      componentProps.enrolledCourses = props.enrolledCourses;
    }
     if (activePage === 'Checkout') {
      componentProps.cart = props.cart;
      componentProps.onRemoveFromCart = props.onRemoveFromCart;
      componentProps.onPurchase = props.onPurchase;
    }
    // Add chat props
    if (activePage === 'Messages') {
        componentProps.chatData = props.chatData;
        componentProps.unreadCounts = props.unreadCounts;
        componentProps.onSendMessage = props.onSendMessage;
        componentProps.onMarkAsRead = props.onMarkAsRead;
    }


    return <PageComponent {...componentProps} />;
  }

  // Fallback for any page not found in the map
  return (
    <div>
        <div className="flex items-center space-x-4">
            <DashboardIcon className="w-10 h-10 text-slate-500" />
            <div>
            <h1 className="text-3xl font-bold text-black">Page Not Found</h1>
            <p className="text-black mt-1">The page you are looking for does not exist.</p>
            </div>
      </div>
    </div>
  );
};

export default ContentRouter;