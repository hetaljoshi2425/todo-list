'use client';

import { useState, useEffect } from 'react';
import { LogIn, UserPlus, Mail, Lock, User as UserIcon, Check, Circle } from 'lucide-react';

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData extends LoginData {
  name: string;
  password_confirmation: string;
}

interface AuthFormProps {
  mode: 'login' | 'register';
  onSubmit: (data: LoginData | RegisterData) => Promise<void>;
  onToggleMode: () => void;
  isLoading?: boolean;
}

export default function AuthForm({ mode, onSubmit, onToggleMode, isLoading = false }: AuthFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setName('');
    setEmail('');
    setPassword('');
    setPasswordConfirmation('');
    setErrors({});
  }, [mode]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('Must be at least 8 characters long');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Must contain at least one number');
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('Must contain at least one special character (!@#$%^&*...)');
    }

    return { isValid: errors.length === 0, errors };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validationErrors: Record<string, string> = {};

    if (mode === 'register' && !name.trim()) {
      validationErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      validationErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      validationErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      validationErrors.password = 'Password is required';
    } else if (mode === 'register') {
      const passwordValidation = validatePassword(password);
      if (!passwordValidation.isValid) {
        validationErrors.password = passwordValidation.errors.join('. ');
      }
    }

    if (mode === 'register') {
      if (!passwordConfirmation) {
        validationErrors.password_confirmation = 'Please confirm your password';
      } else if (password !== passwordConfirmation) {
        validationErrors.password_confirmation = 'Passwords do not match';
      }
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      if (mode === 'register') {
        await onSubmit({ name, email, password, password_confirmation: passwordConfirmation });
      } else {
        await onSubmit({ email, password });
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { errors?: Record<string, string[]>; message?: string } } };
      if (err.response?.data?.errors) {
        const apiErrors: Record<string, string> = {};
        Object.keys(err.response.data.errors).forEach(key => {
          const messages = err.response?.data?.errors?.[key];
          if (messages && messages.length > 0) {
            apiErrors[key] = messages[0];
          }
        });
        setErrors(apiErrors);
      } else {
        setErrors({ general: err.response?.data?.message || 'An error occurred' });
      }
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
      {errors.general && (
        <div className="p-3 bg-blue-600 rounded-lg">
          <p className="text-red-700 font-medium text-sm">{errors.general}</p>
        </div>
      )}

      {mode === 'register' && (
        <div>
          <label htmlFor="name" className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">
            Name
          </label>
          <div className="relative">
            <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full pl-10 pr-3 py-2.5 border-2 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-sm ${errors.name ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'
                }`}
              placeholder="Your name"
              disabled={isLoading}
            />
          </div>
          {errors.name && <p className="mt-1 text-xs text-red-600 font-medium">{errors.name}</p>}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full pl-10 pr-3 py-2.5 border-2 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-sm ${errors.email ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'
              }`}
            placeholder="your@email.com"
            disabled={isLoading}
          />
        </div>
        {errors.email && <p className="mt-1 text-xs text-red-600 font-medium">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full pl-10 pr-3 py-2.5 border-2 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-sm ${errors.password ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'
              }`}
            placeholder={mode === 'register' ? 'Min. 8 characters' : 'Your password'}
            disabled={isLoading}
          />
        </div>
        {errors.password && <p className="mt-1 text-xs text-red-600 font-medium">{errors.password}</p>}
        {mode === 'register' && !errors.password && (
          <div className="mt-2 p-3 bg-gray-50 border-2 border-gray-200 rounded-lg">
            <p className="text-[10px] font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Password requirements:</p>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] text-gray-600 font-medium">
              <li className="flex items-center gap-1.5">
                {password.length >= 8 ? (
                  <Check className="w-3 h-3 text-green-600" />
                ) : (
                  <Circle className="w-3 h-3 text-gray-300" />
                )}
                At least 8 characters
              </li>
              <li className="flex items-center gap-1.5">
                {/[A-Z]/.test(password) ? (
                  <Check className="w-3 h-3 text-green-600" />
                ) : (
                  <Circle className="w-3 h-3 text-gray-300" />
                )}
                One uppercase letter
              </li>
              <li className="flex items-center gap-1.5">
                {/[a-z]/.test(password) ? (
                  <Check className="w-3 h-3 text-green-600" />
                ) : (
                  <Circle className="w-3 h-3 text-gray-300" />
                )}
                One lowercase letter
              </li>
              <li className="flex items-center gap-1.5">
                {/[0-9]/.test(password) ? (
                  <Check className="w-3 h-3 text-green-600" />
                ) : (
                  <Circle className="w-3 h-3 text-gray-300" />
                )}
                One number
              </li>
              <li className="flex items-center gap-1.5 col-span-2">
                {/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? (
                  <Check className="w-3 h-3 text-green-600" />
                ) : (
                  <Circle className="w-3 h-3 text-gray-300" />
                )}
                One special character
              </li>
            </ul>
          </div>
        )}
      </div>

      {mode === 'register' && (
        <div>
          <label htmlFor="password_confirmation" className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="password"
              id="password_confirmation"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 border-2 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium text-sm border-gray-300 hover:border-blue-300"
              placeholder="Confirm your password"
              disabled={isLoading}
            />
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
            Processing...
          </>
        ) : mode === 'login' ? (
          <>
            <LogIn className="w-5 h-5 mr-2" />
            Sign In
          </>
        ) : (
          <>
            Create Account
          </>
        )}
      </button>

      <div className="text-center">
        <button
          type="button"
          onClick={onToggleMode}
          className="text-blue-600 hover:text-blue-700 font-medium text-xs transition-colors"
          disabled={isLoading}
        >
          {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
        </button>
      </div>
    </form>
  );
}


