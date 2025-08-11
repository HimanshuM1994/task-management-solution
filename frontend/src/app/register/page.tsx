'use client';

import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
// import { useRouter } from 'next/router'; // For Next.js pages router
import { useRouter } from 'next/navigation'; 
import { Eye, EyeOff, Mail, Lock, User, UserPlus, AlertCircle, Check } from 'lucide-react';

// Validation schema using Zod
const registrationSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]*$/, 'First name can only contain letters and spaces'),
  
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters')
    .regex(/^[a-zA-Z\s]*$/, 'Last name can only contain letters and spaces'),
  
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(100, 'Email must be less than 100 characters'),
  
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must be less than 100 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
  
  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
  
  agreeToTerms: z
    .boolean()
    .refine(val => val === true, {
      message: 'You must agree to the terms and conditions'
    })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

// TypeScript type inference from Zod schema
type RegistrationFormData = z.infer<typeof registrationSchema>;

// API response types
interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

interface RegistrationResponse {
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    createdAt: string;
  };
  token: string;
}

// Custom hook for API calls
const useRegistration = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const registerUser = async (data: RegistrationFormData): Promise<ApiResponse<RegistrationResponse>> => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with your actual API endpoint
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Registration failed');
      }

      const result: ApiResponse<RegistrationResponse> = await response.json();
      return result;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { registerUser, isLoading };
};

// Main component
const RegistrationPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string>('');
  
  const { registerUser, isLoading } = useRegistration();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, touchedFields },
    reset,
    setError,
    clearErrors
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    }
  });

  const onSubmit: SubmitHandler<RegistrationFormData> = async (data) => {
    try {
      setApiError('');
      clearErrors();
      
      const response = await registerUser(data);
      
      if (response.success) {
        // Handle successful registration
        console.log('Registration successful:', response.data);
        
        // Reset form
        reset();
        
        // Show success message or redirect
        alert('Registration successful! Welcome aboard!');
        
        // In a real app, you might want to:
        // - Store the token in localStorage/cookies
        // - Redirect to dashboard or login page
        // - Show a success toast notification
        
      } else {
        // Handle validation errors from API
        if (response.errors) {
          Object.entries(response.errors).forEach(([field, messages]) => {
            setError(field as keyof RegistrationFormData, {
              type: 'server',
              message: messages[0]
            });
          });
        } else {
          setApiError(response.message || 'Registration failed');
        }
      }
    } catch (error) {
      console.error('Registration error:', error);
      setApiError(error instanceof Error ? error.message : 'An unexpected error occurred');
    }
  };

  const getFieldError = (fieldName: keyof RegistrationFormData): string => {
    return errors[fieldName]?.message || '';
  };

  const isFieldTouched = (fieldName: keyof RegistrationFormData): boolean => {
    return touchedFields[fieldName] || false;
  };

  const getFieldBorderClass = (fieldName: keyof RegistrationFormData): string => {
    const hasError = getFieldError(fieldName);
    const isTouched = isFieldTouched(fieldName);
    
    if (hasError) return 'border-red-300 focus:ring-red-500';
    if (isTouched && !hasError) return 'border-green-300 focus:ring-green-500';
    return 'border-gray-200 focus:ring-blue-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      </div>

      {/* Main Container */}
      <div className="relative w-full max-w-md z-10">
        {/* Glass Card */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-8 transform transition-all duration-300">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl shadow-lg mb-4">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
              Create Account
            </h1>
            <p className="text-gray-600">Join us and start your journey today</p>
          </div>

          {/* API Error Message */}
          {apiError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-red-700 text-sm">{apiError}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              {/* First Name */}
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <User className="w-4 h-4 text-green-500" />
                  First Name
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    id="firstName"
                    {...register('firstName')}
                    className={`w-full px-4 py-3 bg-white/50 border ${getFieldBorderClass('firstName')} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 placeholder:text-gray-400 group-hover:bg-white/70`}
                    placeholder="John"
                    autoComplete="given-name"
                  />
                </div>
                {getFieldError('firstName') && (
                  <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {getFieldError('firstName')}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <User className="w-4 h-4 text-green-500" />
                  Last Name
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    id="lastName"
                    {...register('lastName')}
                    className={`w-full px-4 py-3 bg-white/50 border ${getFieldBorderClass('lastName')} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 placeholder:text-gray-400 group-hover:bg-white/70`}
                    placeholder="Doe"
                    autoComplete="family-name"
                  />
                </div>
                {getFieldError('lastName') && (
                  <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {getFieldError('lastName')}
                  </p>
                )}
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500" />
                Email Address
              </label>
              <div className="relative group">
                <input
                  type="email"
                  id="email"
                  {...register('email')}
                  className={`w-full px-4 py-3 bg-white/50 border ${getFieldBorderClass('email')} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 placeholder:text-gray-400 pr-12 group-hover:bg-white/70`}
                  placeholder="john.doe@example.com"
                  autoComplete="email"
                />
                <div className="absolute inset-y-0 right-3 flex items-center">
                  <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
              </div>
              {getFieldError('email') && (
                <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {getFieldError('email')}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-500" />
                Password
              </label>
              <div className="relative group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  {...register('password')}
                  className={`w-full px-4 py-3 bg-white/50 border ${getFieldBorderClass('password')} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 placeholder:text-gray-400 pr-12 group-hover:bg-white/70`}
                  placeholder="Create a secure password"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {getFieldError('password') && (
                <p className="text-red-600 text-xs mt-1 flex items-start gap-1">
                  <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  <span>{getFieldError('password')}</span>
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-500" />
                Confirm Password
              </label>
              <div className="relative group">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  {...register('confirmPassword')}
                  className={`w-full px-4 py-3 bg-white/50 border ${getFieldBorderClass('confirmPassword')} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 placeholder:text-gray-400 pr-12 group-hover:bg-white/70`}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {getFieldError('confirmPassword') && (
                <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {getFieldError('confirmPassword')}
                </p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="relative">
                  <input
                    type="checkbox"
                    id="agreeToTerms"
                    {...register('agreeToTerms')}
                    className="sr-only"
                  />
                  <label
                    htmlFor="agreeToTerms"
                    className={`w-5 h-5 rounded-md border-2 cursor-pointer transition-all duration-200 flex items-center justify-center ${
                      getFieldError('agreeToTerms')
                        ? 'border-red-300'
                        : isFieldTouched('agreeToTerms') && !getFieldError('agreeToTerms')
                        ? 'bg-gradient-to-r from-green-500 to-blue-500 border-green-500'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {isFieldTouched('agreeToTerms') && !getFieldError('agreeToTerms') && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </label>
                </div>
                <label htmlFor="agreeToTerms" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
                  I agree to the{' '}
                  <button 
                    type="button" 
                    className="text-blue-600 hover:text-blue-700 font-medium hover:underline focus:outline-none focus:underline"
                    onClick={() => window.open('/terms', '_blank')}
                  >
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button 
                    type="button" 
                    className="text-blue-600 hover:text-blue-700 font-medium hover:underline focus:outline-none focus:underline"
                    onClick={() => window.open('/privacy', '_blank')}
                  >
                    Privacy Policy
                  </button>
                </label>
              </div>
              {getFieldError('agreeToTerms') && (
                <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {getFieldError('agreeToTerms')}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !isValid}
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Creating Account...
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <UserPlus className="w-5 h-5" />
                  Create Account
                </div>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <button 
                type="button"
                className="text-blue-600 hover:text-blue-700 font-semibold transition-colors hover:underline focus:outline-none focus:underline"
                onClick={() => {
                  // For Next.js routing - replace with your preferred routing method
                  if (typeof window !== 'undefined') {
                    // Option 1: Direct navigation
                    // window.location.href = '/login';
                    
                    // Option 2: If using Next.js router, uncomment below:
                    // import { useRouter } from 'next/router';
                    const router = useRouter();
                    router.push('/login');
                    
                    // Option 3: If using Next.js 13+ app router, uncomment below:
                    // import { useRouter } from 'next/navigation';
                    // const router = useRouter();
                    // router.push('/login');
                  }
                }}
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>

        {/* Static Elements */}
        <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full opacity-60 shadow-lg"></div>
        <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-green-400 rounded-full opacity-60 shadow-lg"></div>
        <div className="absolute top-1/2 -left-8 w-4 h-4 bg-pink-400 rounded-full opacity-60 shadow-lg"></div>
        <div className="absolute top-1/4 -right-6 w-5 h-5 bg-indigo-400 rounded-full opacity-60 shadow-lg"></div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </div>
  );
};

export default RegistrationPage;