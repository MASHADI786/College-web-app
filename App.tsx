import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ClerkProvider, SignedIn, SignedOut, useUser, useClerk } from '@clerk/clerk-react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AuthPage from './pages/AuthPage';
import ContentRouter from './pages/ContentRouter';
import FloatingCart from './components/FloatingCart';

import { conversationsData, getParticipantById, ChatParticipant, Message } from './data/chat';
import { Course, Chapter, Lesson, Quiz, QuizQuestion, CurriculumItem } from './data/courses';

// --- Type definitions (remain the same) ---
export type Role = 'Student / Freelancer' | 'College Admin' | 'Agency Partner';

export interface UserProfile {
  name: string;
  initials: string;
  email: string;
  id: string;
  role: Role;
}

export type { Course, Chapter, CurriculumItem, Lesson, Quiz, QuizQuestion, ChatParticipant, Message };

export interface Conversation {
  id: string;
  participants: ChatParticipant[];
  messages: Message[];
}

// --- Environment Variable for Clerk ---
const VITE_CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!VITE_CLERK_PUBLISHABLE_KEY) {
  throw new Error("Missing Clerk Publishable Key. Please add VITE_CLERK_PUBLISHABLE_KEY to your .env.local file.");
}

const API_URL = 'http://localhost:5000'; // This can still be used for non-auth API calls

// ============================================================================
// This is the core application component, rendered only when the user is signed in.
// ============================================================================
const MainApp: React.FC = () => {
  // 1. Clerk's useUser hook replaces manual user state and fetching
  const { user: clerkUser, isLoaded } = useUser();
  const { signOut } = useClerk();

  // 2. Create a user profile in the app's format from the Clerk user object
  const userProfile = useMemo<UserProfile | null>(() => {
    if (!clerkUser) return null;

    // NOTE: This assumes you store the 'role' in Clerk's user metadata.
    // Go to your Clerk Dashboard -> Users -> (select a user) -> Metadata -> Public Metadata
    // Add: { "role": "Student / Freelancer" }
    const role = (clerkUser.publicMetadata?.role as Role) || 'Student / Freelancer';
    const name = clerkUser.fullName || "User";

    return {
      id: clerkUser.id,
      name: name,
      email: clerkUser.primaryEmailAddress?.emailAddress || '',
      initials: name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase(),
      role: role,
    };
  }, [clerkUser]);

  // --- All other application state remains the same ---
  const [activePage, setActivePage] = useState('Dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('theme') as 'light' | 'dark') || 'light');
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
  const [cart, setCart] = useState<Course[]>([]);
  const [viewingCourseId, setViewingCourseId] = useState<string | null>(null);

  const chatData = useMemo((): Conversation[] => {
    return conversationsData.map(conv => ({
      ...conv,
      participants: conv.participantIds.map(id => getParticipantById(id)).filter((p): p is ChatParticipant => p !== undefined)
    }));
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  // 3. Fetch non-user-specific data like courses
  const fetchCourses = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/courses`);
      const data = await res.json();
      setAllCourses(data);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
    // In a real app, you would fetch enrolled course IDs from your backend using the user's ID
    if (userProfile) {
        // e.g., fetch(`${API_URL}/api/users/${userProfile.id}/enrolled-courses`)
        setEnrolledCourseIds(['react-adv-patterns']);
    }
  }, [fetchCourses, userProfile]);

  // 4. Update the logout handler to use Clerk's signOut
  const handleLogout = () => {
    signOut();
  };

  // --- All other handlers and logic remain largely the same ---
  const totalUnreadCount = 0;

  const handleSendMessage = (conversationId: string, text: string) => {
    if (!userProfile) return;
    console.log(`Sending message "${text}" to conversation ${conversationId}`);
  };

  const handleMarkAsRead = (conversationId: string) => {
    console.log(`Marking conversation ${conversationId} as read.`);
  };

  const enrolledCourses = useMemo(() => {
    return allCourses.filter(course => enrolledCourseIds.includes(course.id));
  }, [allCourses, enrolledCourseIds]);

  const handleAddToCart = (courseToAdd: Course) => {
    if (cart.some(course => course.id === courseToAdd.id) || enrolledCourseIds.includes(courseToAdd.id)) return;
    setCart(prevCart => [...prevCart, courseToAdd]);
  };

  const handleRemoveFromCart = (courseId: string) => {
    setCart(prevCart => prevCart.filter(course => course.id !== courseId));
  };

  const handlePurchase = () => {
    if (cart.length === 0) return;
    const courseIdsToPurchase = cart.map(c => c.id);
    setEnrolledCourseIds(prev => [...new Set([...prev, ...courseIdsToPurchase])]);
    setCart([]);
    alert('Purchase successful!');
    setActivePage('Enrolled Courses');
  };

  const handleViewCourseDetails = (courseId: string) => {
    setViewingCourseId(courseId);
    setActivePage('Course Details');
  };

  const handleUpdateUser = (updatedProfile: Omit<UserProfile, 'initials' | 'id' | 'role'>) => {
    // This would now be an API call to your backend to update Clerk user metadata
    console.log("Updating user profile:", updatedProfile);
  };

  // 5. Use Clerk's `isLoaded` for the initial loading state
  if (!isLoaded || !userProfile) {
    return <div className="flex h-screen w-full items-center justify-center bg-slate-50 dark:bg-slate-900 text-black dark:text-white">Loading Application...</div>;
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 font-sans">
      <Sidebar
        selectedRole={userProfile.role}
        userName={userProfile.name}
        activePage={activePage}
        setActivePage={setActivePage}
        searchQuery={searchQuery}
      />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <Header
          user={userProfile}
          onLogout={handleLogout}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setActivePage={setActivePage}
          theme={theme}
          setTheme={setTheme}
          totalUnreadCount={totalUnreadCount}
          chatData={chatData}
          unreadCounts={{}}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 dark:bg-slate-900 p-8">
          <ContentRouter
            activePage={activePage}
            selectedRole={userProfile.role}
            currentUser={userProfile}
            onUpdateUser={handleUpdateUser}
            setActivePage={setActivePage}
            allCourses={allCourses}
            enrolledCourses={enrolledCourses}
            enrolledCourseIds={enrolledCourseIds}
            cart={cart}
            onAddToCart={onAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onPurchase={handlePurchase}
            onViewCourseDetails={handleViewCourseDetails}
            viewingCourseId={viewingCourseId}
            chatData={chatData}
            unreadCounts={{}}
            onSendMessage={handleSendMessage}
            onMarkAsRead={handleMarkAsRead}
          />
        </main>
        {cart.length > 0 && userProfile.role === 'Student / Freelancer' && (
          <FloatingCart
            cartCount={cart.length}
            onClick={() => setActivePage('Checkout')}
          />
        )}
      </div>
    </div>
  );
};


// ============================================================================
// This is the main export. It wraps the app with the ClerkProvider
// and uses <SignedIn> and <SignedOut> to control what the user sees.
// ============================================================================
const App: React.FC = () => {
  return (
    <ClerkProvider publishableKey={VITE_CLERK_PUBLISHABLE_KEY}>
        <SignedIn>
            <MainApp />
        </SignedIn>
        <SignedOut>
            <AuthPage />
        </SignedOut>
    </ClerkProvider>
  );
};

export default App;
