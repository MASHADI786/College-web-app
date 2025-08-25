
import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, Conversation } from '../App';
import { SearchIcon, NotificationIcon, MessageIcon, CheckBadgeIcon, LightBulbIcon, DocumentCheckIcon, SunIcon, MoonIcon } from './icons/Icons';

interface HeaderProps {
    user: UserProfile | null;
    onLogout: () => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    setActivePage: (page: string) => void;
    theme: 'light' | 'dark';
    setTheme: React.Dispatch<React.SetStateAction<'light' | 'dark'>>;
    totalUnreadCount: number;
    chatData: Conversation[];
    unreadCounts: Record<string, Record<string, number>>;
}

const notifications = [
    { id: 1, icon: CheckBadgeIcon, text: "Your skill assessment for React was approved!", time: "2 hours ago" },
    { id: 2, icon: LightBulbIcon, text: "New project posted: 'Frontend Developer for SaaS'", time: "8 hours ago" },
    { id: 3, icon: DocumentCheckIcon, text: "Contract for 'Project Alpha' has been signed.", time: "1 day ago" },
];

const Header: React.FC<HeaderProps> = ({ user, onLogout, searchQuery, setSearchQuery, setActivePage, theme, setTheme, totalUnreadCount, chatData, unreadCounts }) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  
  const profileRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  
  const recentMessages = user ? chatData
      .sort((a, b) => new Date(b.messages[b.messages.length - 1]?.timestamp).getTime() - new Date(a.messages[a.messages.length - 1]?.timestamp).getTime())
      .slice(0, 3) : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (messagesRef.current && !messagesRef.current.contains(event.target as Node)) {
        setMessagesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAccountSettingsClick = () => {
    setActivePage('Account Settings');
    setProfileDropdownOpen(false);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };
  
  const handleViewMessages = () => {
      setMessagesOpen(false);
      setActivePage('Messages');
  };

  if (!user) {
      return null; // or a loading skeleton
  }

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0 dark:bg-slate-800 dark:border-slate-700">
      <div className="flex items-center w-1/3">
        <div className="relative w-full max-w-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="w-5 h-5 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Global Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 border border-slate-300 rounded-md py-2 pl-10 pr-4 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200 dark:placeholder-slate-400"
          />
        </div>
      </div>
      <div className="flex items-center space-x-6">
        <button 
          onClick={toggleTheme} 
          className="text-black hover:text-gray-800 dark:text-slate-400 dark:hover:text-slate-200 focus:outline-none"
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
        </button>
        <div className="relative" ref={notificationsRef}>
            <button onClick={() => setNotificationsOpen(!notificationsOpen)} className="text-black hover:text-gray-800 dark:text-slate-400 dark:hover:text-slate-200 focus:outline-none">
                <NotificationIcon className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">3</span>
            </button>
            {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                    <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                        <h3 className="font-semibold text-sm text-black dark:text-slate-200">Notifications</h3>
                    </div>
                    <ul className="py-1 max-h-80 overflow-y-auto">
                        {notifications.map(n => (
                            <li key={n.id} className="flex items-start p-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                <div className="flex-shrink-0 bg-blue-100 rounded-full p-2 mr-3 dark:bg-blue-900/50">
                                    <n.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-black dark:text-slate-300">{n.text}</p>
                                    <p className="text-xs text-black dark:text-slate-400 mt-1">{n.time}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                     <div className="p-2 border-t border-slate-200 dark:border-slate-700 text-center">
                        <a href="#" className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline">View All Notifications</a>
                    </div>
                </div>
            )}
        </div>
        <div className="relative" ref={messagesRef}>
            <button onClick={() => setMessagesOpen(!messagesOpen)} className="text-black hover:text-gray-800 dark:text-slate-400 dark:hover:text-slate-200 focus:outline-none">
              <MessageIcon className="w-6 h-6" />
              {totalUnreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">{totalUnreadCount}</span>
              )}
            </button>
            {messagesOpen && (
                 <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                    <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                        <h3 className="font-semibold text-sm text-black dark:text-slate-200">Messages</h3>
                    </div>
                    <ul className="py-1 max-h-80 overflow-y-auto">
                        {recentMessages.map(conv => {
                             const otherParticipant = conv.participants.find(p => p.id !== user.id);
                             const lastMessage = conv.messages[conv.messages.length - 1];
                             const isUnread = (unreadCounts[conv.id]?.[user.id] || 0) > 0;

                             if (!otherParticipant || !lastMessage) return null;

                             return (
                                 <li key={conv.id} onClick={handleViewMessages} className={`flex items-start p-3 transition-colors cursor-pointer ${isUnread ? 'bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-black dark:text-slate-300 font-bold mr-3 flex-shrink-0">
                                        {otherParticipant?.avatarInitials}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center">
                                            <p className="text-sm font-semibold text-black dark:text-slate-200">{otherParticipant?.name}</p>
                                        </div>
                                        <p className={`text-sm text-black dark:text-slate-300 truncate ${isUnread && 'font-bold'}`}>{lastMessage.text}</p>
                                    </div>
                                </li>
                             )
                        })}
                    </ul>
                     <div className="p-2 border-t border-slate-200 dark:border-slate-700 text-center">
                        <button onClick={handleViewMessages} className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline">View All Messages</button>
                    </div>
                </div>
            )}
        </div>
        <div className="relative" ref={profileRef}>
            <button 
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)} 
                className="flex items-center space-x-3 cursor-pointer focus:outline-none"
                aria-haspopup="true"
                aria-expanded={profileDropdownOpen}
            >
                <div className="w-9 h-9 rounded-full bg-blue-200 dark:bg-blue-900/50 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold">
                    {user.initials}
                </div>
                <span className="text-sm font-medium text-black dark:text-slate-300">{user.name}</span>
            </button>
            {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                    <button onClick={() => { setActivePage('My Public Portfolio'); setProfileDropdownOpen(false); }} className="w-full text-left block px-4 py-2 text-sm text-black hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">My Public Portfolio</button>
                    <button onClick={handleAccountSettingsClick} className="w-full text-left block px-4 py-2 text-sm text-black hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">Account Settings</button>
                    <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>
                    <button onClick={onLogout} className="w-full text-left block px-4 py-2 text-sm text-black hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors">Logout</button>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;
