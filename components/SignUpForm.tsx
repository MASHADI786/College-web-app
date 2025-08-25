import React, { useState } from 'react';
import { useSignUp } from '@clerk/clerk-react';
import { isClerkAPIResponseError } from '@clerk/shared';
import { Role } from '../App'; // Assuming Role type is exported from App.tsx
import { ChevronDownIcon, UserIcon, EnvelopeIcon, LockClosedIcon } from './icons/Icons';

interface SignUpFormProps {
  switchToLogin: () => void;
}

const SignUpForm: React.FC<SignUpFormProps> = ({ switchToLogin }) => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('Student / Freelancer');
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // --- Step 1: Create the user and start the verification process ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) return;

    setError('');
    setIsLoading(true);

    try {
      // Create the user in Clerk with name and role metadata
      await signUp.create({
        emailAddress: email,
        password,
        // Pass custom fields to public metadata
        publicMetadata: {
          role: role,
        },
        // You can also pass the user's name
        firstName: name.split(' ')[0],
        lastName: name.split(' ').slice(1).join(' '),
      });

      // Send the email verification code
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });

      // Move to the verification screen
      setPendingVerification(true);
    } catch (err: any) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors[0]?.longMessage || 'An error occurred during sign-up.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // --- Step 2: Verify the user's email code ---
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) return;
    
    setError('');
    setIsLoading(true);

    try {
      const result = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (result.status === 'complete') {
        // Set the active session, which will log the user in and
        // trigger the <SignedIn> component in App.tsx
        await setActive({ session: result.createdSessionId });
      } else {
        console.log(result); // Handle other statuses if necessary
      }
    } catch (err: any) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors[0]?.longMessage || 'Invalid verification code.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {!pendingVerification ? (
        // --- Sign-Up Form ---
        <div>
          <h2 className="text-2xl font-bold text-center text-black dark:text-slate-100 mb-1">Create an Account</h2>
          <p className="text-center text-black dark:text-slate-400 text-sm mb-8">Get started by creating your account.</p>
          {error && <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="signup-role" className="block text-sm font-medium text-black dark:text-slate-300 mb-1">I am a...</label>
              <div className="relative">
                <select
                  id="signup-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="w-full p-3 pl-4 text-sm border border-slate-300 rounded-lg appearance-none bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                >
                  <option>Student / Freelancer</option>
                  <option>College Admin</option>
                  <option>Agency Partner</option>
                </select>
                <ChevronDownIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label htmlFor="fullname" className="block text-sm font-medium text-black dark:text-slate-300 mb-1">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5"><UserIcon className="w-5 h-5 text-slate-400"/></span>
                <input type="text" id="fullname" value={name} onChange={e => setName(e.target.value)} required className="w-full p-3 pl-10 border border-slate-300 rounded-lg text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200" placeholder="Your Name" />
              </div>
            </div>
            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-black dark:text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5"><EnvelopeIcon className="w-5 h-5 text-slate-400"/></span>
                <input type="email" id="signup-email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full p-3 pl-10 border border-slate-300 rounded-lg text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label htmlFor="password-signup" className="block text-sm font-medium text-black dark:text-slate-300 mb-1">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5"><LockClosedIcon className="w-5 h-5 text-slate-400"/></span>
                <input type="password" id="password-signup" value={password} onChange={e => setPassword(e.target.value)} required className="w-full p-3 pl-10 border border-slate-300 rounded-lg text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200" placeholder="••••••••" />
              </div>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700" disabled={isLoading}>
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          <p className="text-center text-sm text-black dark:text-slate-400 mt-8">
            Already have an account?{' '}
            <button onClick={switchToLogin} className="font-semibold text-blue-600 hover:underline focus:outline-none dark:text-blue-400">
              Login
            </button>
          </p>
        </div>
      ) : (
        // --- Verification Form ---
        <div>
          <h2 className="text-2xl font-bold text-center text-black dark:text-slate-100 mb-1">Verify Your Email</h2>
          <p className="text-center text-black dark:text-slate-400 text-sm mb-8">A verification code was sent to your email.</p>
          {error && <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm">{error}</p>}
          <form onSubmit={handleVerify} className="space-y-6">
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-black dark:text-slate-300 mb-1">Verification Code</label>
              <input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                placeholder="Enter code..."
              />
            </div>
            <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700">
              {isLoading ? 'Verifying...' : 'Verify Email'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default SignUpForm;
