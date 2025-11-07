// FIX: Implement VerifyEmailPage to instruct users to check their email and provide options to resend the verification link or go back to login.
import React, { useState } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { auth } from '../firebaseConfig';
import { sendEmailVerification } from 'firebase/auth';

interface VerifyEmailPageProps {
  onBackToLogin: () => void;
}

const VerifyEmailPage: React.FC<VerifyEmailPageProps> = ({ onBackToLogin }) => {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const userEmail = auth.currentUser?.email;

  const handleResendVerification = async () => {
    const user = auth.currentUser;
    if (user) {
      setIsLoading(true);
      setMessage('');
      try {
        await sendEmailVerification(user);
        setMessage('A new verification email has been sent.');
      } catch (error) {
        setMessage('Failed to send verification email. Please try again later.');
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 p-4 animate-[fadeIn_0.5s_ease-in-out]">
      <Card className="max-w-md w-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Verify Your Email</h2>
          <p className="text-text-secondary mb-6">
            A verification link has been sent to <span className="font-bold text-text-primary">{userEmail}</span>. Please check your inbox and click the link to activate your account.
          </p>
          <p className="text-text-secondary mb-6">
            Once verified, you can log in.
          </p>
          <div className="flex flex-col items-center gap-4">
             <Button onClick={onBackToLogin} className="w-full">
                Back to Login
            </Button>
            <div className="text-sm text-text-secondary">
                Didn't receive an email?{' '}
                <button onClick={handleResendVerification} disabled={isLoading} className="text-accent hover:underline disabled:text-text-secondary disabled:cursor-not-allowed">
                {isLoading ? 'Sending...' : 'Resend verification'}
                </button>
            </div>
          </div>
          {message && <p className="mt-4 text-sm text-gold">{message}</p>}
        </div>
      </Card>
    </div>
  );
};

export default VerifyEmailPage;
