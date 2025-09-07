import React, { useState } from 'react';
import { User } from '../../types';
import Button from '../common/Button';
import Card from '../common/Card';
import * as authService from '../../services/authService';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="flex items-center justify-center min-h-screen bg-light dark:bg-dark p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-primary-500">
                <path fillRule="evenodd" d="M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm5 3v8h5.5a3.5 3.5 0 000-7H8zm2 2h3.5a1.5 1.5 0 010 3H10v-3z" clipRule="evenodd" />
            </svg>
        </div>
        <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">
            {isLoginView ? 'Welcome Back!' : 'Create Your Account'}
        </h1>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
            {isLoginView ? 'Log in to continue to CreatorFlow.' : 'Join to start growing your channel.'}
        </p>

        <Card>
          {isLoginView ? (
            <LoginForm onLogin={onLogin} onSwitchToRegister={() => setIsLoginView(false)} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setIsLoginView(true)} />
          )}
        </Card>
      </div>
    </div>
  );
};


// --- Login Form Component ---
const LoginForm: React.FC<{onLogin: (user: User) => void; onSwitchToRegister: () => void;}> = ({ onLogin, onSwitchToRegister }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const user = await authService.login(email, password);
            onLogin(user);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };
    
    const inputStyles = "mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400";

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
             {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className={inputStyles} />
            </div>
            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required className={inputStyles} />
            </div>
            <Button type="submit" isLoading={isLoading} className="w-full">Log In</Button>
            <p className="text-sm text-center text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
                <button type="button" onClick={onSwitchToRegister} className="font-medium text-primary-600 hover:underline dark:text-primary-400">Sign up</button>
            </p>
        </form>
    );
};


// --- Register Form Component ---
const RegisterForm: React.FC<{onSwitchToLogin: () => void;}> = ({ onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);
        try {
            await authService.register(name, email, password);
            setSuccess('Registration successful! Please log in.');
            setTimeout(onSwitchToLogin, 2000); // Switch to login after 2s
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };
    
    const inputStyles = "mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400";


    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            {success && <p className="text-green-500 text-sm text-center">{success}</p>}
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} required className={inputStyles} />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className={inputStyles} />
            </div>
            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required className={inputStyles} minLength={6} />
            </div>
            <Button type="submit" isLoading={isLoading} className="w-full">Create Account</Button>
            <p className="text-sm text-center text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <button type="button" onClick={onSwitchToLogin} className="font-medium text-primary-600 hover:underline dark:text-primary-400">Log in</button>
            </p>
        </form>
    );
};

export default AuthPage;
