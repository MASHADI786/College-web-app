
import React from 'react';
import { Role } from '../App';
import { 
    AcademicCapIcon, BookOpenIcon, BriefcaseIcon, BuildingOffice2Icon, ChartBarIcon,
    Cog6ToothIcon, CurrencyDollarIcon, DashboardIcon, IdentificationIcon, SparklesIcon,
    UsersIcon, MagnifyingGlassIcon, DocumentTextIcon, DocumentCheckIcon, ScaleIcon,
    StarIcon, PaintBrushIcon, ClipboardDocumentCheckIcon, DocumentPlusIcon, ArrowsRightLeftIcon,
    BuildingLibraryIcon, ClockIcon, BanknotesIcon, TicketIcon, CalendarIcon, UserGroupIcon,
    UserPlusIcon, PlusCircleIcon, WrenchScrewdriverIcon, GlobeAltIcon, CheckBadgeIcon,
    MegaphoneIcon, ArrowTrendingUpIcon, LightBulbIcon, DocumentArrowUpIcon,
    AdjustmentsHorizontalIcon, ArchiveBoxIcon, CreditCardIcon, UserCircleIcon, GavelIcon,
    ChatBubbleLeftRightIcon
} from './icons/Icons';


interface NavItemProps {
  label: string;
  active?: boolean;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ label, active = false, icon: Icon, onClick }) => {
  return (
    <li
      onClick={onClick}
      className={`flex items-center p-3 text-sm cursor-pointer rounded-lg transition-colors ${
        active
          ? 'bg-blue-600 text-white font-semibold'
          : 'text-black hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700'
      }`}
    >
      <Icon className={`w-5 h-5 mr-3 flex-shrink-0 ${active ? 'text-white' : 'text-gray-700 dark:text-slate-500'}`} />
      <span>{label}</span>
    </li>
  );
};

const NavGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  return (
    <div>
      <h3 className="px-3 py-2 text-xs font-semibold text-gray-800 dark:text-slate-500 uppercase tracking-wider">
        {title}
      </h3>
      <ul className="space-y-1">{children}</ul>
    </div>
  );
};

interface SidebarProps {
  selectedRole: Role;
  userName: string;
  activePage: string;
  setActivePage: (page: string) => void;
  searchQuery: string;
}

const sidebarNavConfig: Record<Role, { title: string; items: { label: string; icon: React.FC<React.SVGProps<SVGSVGElement>> }[] }[]> = {
  'Student / Freelancer': [
    { title: 'Main', items: [{ label: 'Dashboard', icon: DashboardIcon }, { label: 'Messages', icon: ChatBubbleLeftRightIcon }, { label: 'My Public Portfolio', icon: IdentificationIcon }] },
    { 
        title: 'My Learning', 
        items: [
            { label: 'Enrolled Courses', icon: BookOpenIcon }, 
            { label: 'Learning Paths', icon: AcademicCapIcon }, 
            { label: 'Wishlist', icon: StarIcon }, 
            { label: 'My Creations', icon: SparklesIcon }, 
            { label: 'Analytics', icon: ChartBarIcon }
        ] 
    },
    { 
        title: 'Freelance Hub', 
        items: [
            { label: 'Find Projects', icon: MagnifyingGlassIcon }, 
            { label: 'My Applications', icon: DocumentTextIcon }, 
            { label: 'Freelance Contracts', icon: DocumentCheckIcon }, 
            { label: 'Bidding & Auctions', icon: GavelIcon }, 
            { label: 'Client Reviews', icon: StarIcon }
        ] 
    },
    { 
        title: 'Portfolio & Profile', 
        items: [
            { label: 'Portfolio Builder', icon: PaintBrushIcon }, 
            { label: 'Skill Assessments', icon: ClipboardDocumentCheckIcon }, 
            { label: 'Resume Builder', icon: DocumentPlusIcon }
        ] 
    },
    { 
        title: 'Financials', 
        items: [
            { label: 'Income & Expenses', icon: ArrowsRightLeftIcon }, 
            { label: 'Invoices', icon: DocumentTextIcon }, 
            { label: 'Tax Assistant', icon: BuildingLibraryIcon }, 
            { label: 'Transaction History', icon: ClockIcon }, 
            { label: 'Payout Settings', icon: BanknotesIcon }
        ] 
    },
    { 
        title: 'Community & Events', 
        items: [
            { label: 'Browse Events', icon: TicketIcon }, 
            { label: 'My Events', icon: CalendarIcon }, 
            { label: 'Study Groups', icon: UserGroupIcon }, 
            { label: 'Mentorship', icon: UserPlusIcon }
        ] 
    },
  ],
  'College Admin': [
    { title: 'Main', items: [{ label: 'Dashboard', icon: DashboardIcon }, { label: 'Messages', icon: ChatBubbleLeftRightIcon }] },
    { 
        title: 'Event Management', 
        items: [
            { label: 'Create New Event', icon: PlusCircleIcon }, 
            { label: 'Manage Events', icon: WrenchScrewdriverIcon }, 
            { label: 'Resource Booking', icon: CalendarIcon }, 
            { label: 'Inter-College Invites', icon: GlobeAltIcon }
        ] 
    },
    { 
        title: 'Student Engagement', 
        items: [
            { label: 'Attendance Tracking', icon: CheckBadgeIcon }, 
            { label: 'Student Portfolios', icon: IdentificationIcon }, 
            { label: 'Skill Directory', icon: BookOpenIcon }, 
            { label: 'Announcements', icon: MegaphoneIcon }
        ] 
    },
    { 
        title: 'Industry Connect', 
        items: [
            { label: 'Agency Partnerships', icon: BuildingOffice2Icon }, 
            { label: 'Job Postings', icon: BriefcaseIcon }, 
            { label: 'Placement Reports', icon: ArrowTrendingUpIcon }
        ] 
    },
    { 
        title: 'Analytics & Reports', 
        items: [
            { label: 'Course Analytics', icon: ChartBarIcon }, 
            { label: 'Event ROI Reports', icon: CurrencyDollarIcon }, 
            { label: 'Skill Gap Analysis', icon: LightBulbIcon }
        ] 
    },
  ],
  'Agency Partner': [
    { title: 'Main', items: [{ label: 'Dashboard', icon: DashboardIcon }, { label: 'Messages', icon: ChatBubbleLeftRightIcon }] },
    { 
        title: 'Project Management', 
        items: [
            { label: 'Post a New Job', icon: DocumentArrowUpIcon }, 
            { label: 'Manage Postings', icon: AdjustmentsHorizontalIcon }, 
            { label: 'Active Contracts', icon: DocumentCheckIcon }, 
            { label: 'Project Templates', icon: ArchiveBoxIcon }, 
            { label: 'Milestone Payments', icon: CreditCardIcon }
        ] 
    },
    { 
        title: 'Talent Acquisition', 
        items: [
            { label: 'Talent Search', icon: MagnifyingGlassIcon }, 
            { label: 'Saved Searches', icon: StarIcon }, 
            { label: 'Talent Pools', icon: UsersIcon }, 
            { label: 'Interview Scheduler', icon: CalendarIcon }
        ] 
    },
    { 
        title: 'Financials', 
        items: [
            { label: 'Payment History', icon: ClockIcon }, 
            { label: 'Manage Invoices', icon: DocumentTextIcon }, 
            { label: 'Budget Tracker', icon: ScaleIcon }, 
            { label: 'Add/Manage Payment Methods', icon: CreditCardIcon }
        ] 
    },
    { 
        title: 'Company Settings', 
        items: [
            { label: 'User Management', icon: UserCircleIcon }, 
            { label: 'Company Profile', icon: Cog6ToothIcon }
        ] 
    },
  ],
};


const Sidebar: React.FC<SidebarProps> = ({ selectedRole, userName, activePage, setActivePage, searchQuery }) => {

  const filteredNavItems = sidebarNavConfig[selectedRole]
    .map(group => ({
      ...group,
      items: group.items.filter(item =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter(group => group.items.length > 0);

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col dark:bg-slate-800 dark:border-slate-700">
      <div className="h-16 flex items-center justify-start px-6 border-b border-slate-200 dark:border-slate-700">
        <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-500">AdiGen</h1>
      </div>
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <p className="font-bold text-black dark:text-slate-200 text-sm">{userName}</p>
        <p className="text-xs text-black dark:text-slate-400">{selectedRole}</p>
      </div>
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        {filteredNavItems.length > 0 ? (
          filteredNavItems.map((group) => (
              <NavGroup title={group.title} key={group.title}>
                  {group.items.map((item) => {
                      const isSubPageActive = 
                        (item.label === 'My Creations' && ['Create Course', 'Manage Course Content'].includes(activePage));

                      return (
                        <NavItem 
                            key={item.label}
                            label={item.label} 
                            active={activePage === item.label || isSubPageActive} 
                            icon={item.icon} 
                            onClick={() => setActivePage(item.label)}
                        />
                      )
                  })}
              </NavGroup>
          ))
        ) : (
          <div className="text-center text-sm text-black dark:text-slate-400 px-4 py-8">
            <MagnifyingGlassIcon className="w-8 h-8 mx-auto text-slate-400 dark:text-slate-500 mb-2"/>
            No results found for<br/>
            <strong className="font-semibold">"{searchQuery}"</strong>
          </div>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
