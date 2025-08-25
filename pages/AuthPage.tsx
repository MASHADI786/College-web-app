import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import SignUpForm from '../components/SignUpForm';

// NOTE: The onLogin prop has been removed.
// Clerk's <SignedIn> and <SignedOut> components in App.tsx now
// handle the logic for showing the main app after a successful login.
const AuthPage: React.FC = () => {
    const [isLoginView, setIsLoginView] = useState(true);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col justify-center items-center p-4">
            <div className="mb-8">
                <h1 className="text-5xl font-extrabold text-blue-600 dark:text-blue-500">AdiGen</h1>
            </div>
            <div className="w-full max-w-sm bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
                {isLoginView ? (
                    // The onLoginSuccess prop is no longer needed.
                    <LoginForm switchToSignUp={() => setIsLoginView(false)} />
                ) : (
                    // The onSignUpSuccess prop is also no longer needed.
                    <SignUpForm switchToLogin={() => setIsLoginView(true)} />
                )}
            </div>
        </div>
    );
};

export default AuthPage;
