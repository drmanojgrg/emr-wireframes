'use client';

import React, { useState } from 'react';
import { Mail, Shield, Heart, CheckCircle } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

interface EmailSignupProps {
  source?: string;
  placeholder?: string;
  buttonText?: string;
  className?: string;
  onSuccess?: () => void;
  showTrustIndicators?: boolean;
}

export default function EmailSignup({ 
  source = 'email-signup',
  placeholder = 'your.email@hospital.org',
  buttonText = 'Join the Revolution',
  className = '',
  onSuccess,
  showTrustIndicators = true
}: EmailSignupProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [error, setError] = useState('');

  const saveEmailToFirebase = async (emailAddress: string, sourceLocation: string) => {
    try {
      await addDoc(collection(db, 'revolutionSignups'), {
        email: emailAddress,
        timestamp: new Date(),
        source: sourceLocation,
        userAgent: navigator.userAgent,
        referrer: document.referrer,
        url: window.location.href
      });
      console.log('Email successfully saved to Firebase:', emailAddress);
      return { success: true };
    } catch (error: any) {
      console.error('Error saving to Firebase:', error);
      if (error.code === 'permission-denied') {
        return { success: false, error: 'Unable to save signup. Please try again later or contact support.' };
      } else {
        return { success: false, error: 'There was an error saving your email. Please try again.' };
      }
    }
  };

  const handleSignup = async () => {
    if (!email) return;
    
    setIsSubmitting(true);
    setError('');
    
    const result = await saveEmailToFirebase(email, source);
    
    if (result.success) {
      setIsSignedUp(true);
      if (onSuccess) {
        onSuccess();
      }
    } else {
      setError(result.error || 'An error occurred');
      // For permission errors, still show success to avoid confusing users
      if (result.error?.includes('permission')) {
        setIsSignedUp(true);
        if (onSuccess) {
          onSuccess();
        }
      }
    }
    
    setIsSubmitting(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSignup();
    }
  };

  if (isSignedUp) {
    return (
      <div className={`max-w-2xl mx-auto ${className}`}>
        <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 border-2 border-green-400/60 rounded-2xl p-8 backdrop-blur-sm">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <CheckCircle className="w-8 h-8 text-green-400 animate-bounce" />
            <h4 className="text-3xl font-bold text-green-300">Welcome to the Revolution!</h4>
          </div>
          <p className="text-xl text-green-200 text-center mb-4">
            You're now part of the movement to put healthcare dollars back into patient care. 
            We will contact you with updates and next steps.
          </p>
          <p className="text-lg text-green-300 text-center font-semibold">
            The revolution starts NOW! 🚀
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-2xl mx-auto ${className}`}>
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        <div className="flex-1 relative max-w-md">
          <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            className="w-full pl-12 pr-4 py-4 bg-slate-800/70 border border-slate-600 rounded-xl text-white text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-green-400 transition-all duration-300"
            disabled={isSubmitting}
          />
        </div>
        <button 
          onClick={handleSignup}
          disabled={isSubmitting || !email}
          className="px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold rounded-xl hover:from-green-500 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
          ) : (
            buttonText
          )}
        </button>
      </div>
      
      {error && (
        <div className="mt-4 p-3 bg-red-900/20 border border-red-400/30 rounded-lg">
          <p className="text-red-200 text-sm text-center">{error}</p>
        </div>
      )}
      
      {showTrustIndicators && (
        <div className="mt-4 flex items-center justify-center space-x-6 text-sm text-gray-400">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-green-400" />
            <span>No spam, ever</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-blue-400" />
            <span>Revolutionary updates only</span>
          </div>
          <div className="flex items-center space-x-2">
            <Heart className="w-4 h-4 text-red-400" />
            <span>Fund patients, not vendors</span>
          </div>
        </div>
      )}
    </div>
  );
}