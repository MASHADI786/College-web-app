import React from 'react';
import { useSignIn } from '@clerk/clerk-react';
import { isClerkAPIResponseError } from '@clerk/shared';
import { EnvelopeIcon, LockClosedIcon } from './icons/Icons';

interface LoginFormProps {
  switchToSignUp: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ switchToSignUp }) => {
  const { isLoaded, signIn, setActive } = useSignIn();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) {
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const result = await signIn.create({
        identifier: email,
        password,
      });

      if (result.status === 'complete') {
        // This will set the session as active and trigger the <SignedIn>
        // component in your App.tsx to render the main application.
        await setActive({ session: result.createdSessionId });
      } else {
        // Handle other states like MFA if you have it enabled
        console.log(result);
      }
    } catch (err: any) {
      if (isClerkAPIResponseError(err)) {
        setError(err.errors[0]?.longMessage || 'An error occurred during login.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-black dark:text-slate-100 mb-1">Welcome Back!</h2>
      <p className="text-center text-black dark:text-slate-400 text-sm mb-8">Login to continue to your dashboard.</p>
      {error && <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-black dark:text-slate-300 mb-1">Email Address</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5">
              <EnvelopeIcon className="w-5 h-5 text-slate-400"/>
            </span>
            <input type="email" id="login-email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full p-3 pl-10 border border-slate-300 rounded-lg text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200" placeholder="you@example.com" />
          </div>
        </div>
        <div>
          <label htmlFor="password-login" className="block text-sm font-medium text-black dark:text-slate-300 mb-1">Password</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5">
              <LockClosedIcon className="w-5 h-5 text-slate-400"/>
            </span>
            <input type="password" id="password-login" value={password} onChange={e => setPassword(e.target.value)} required className="w-full p-3 pl-10 border border-slate-300 rounded-lg text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200" placeholder="••••••••" />
          </div>
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400" disabled={isLoading}>
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p className="text-center text-sm text-black dark:text-slate-400 mt-8">
        Don't have an account?{' '}
        <button onClick={switchToSignUp} className="font-semibold text-blue-600 hover:underline focus:outline-none dark:text-blue-400">
          Sign Up
        </button>
      </p>
    </div>
  );
};

export default LoginForm;
