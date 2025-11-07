// FIX: Implement LoginPage component for user authentication using Firebase.
import React, { useState } from 'react';
import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword } from 'firebase/auth';
import Button from './common/Button';
import Card from './common/Card';

interface LoginPageProps {
  onSuccess: () => void;
  onSwitchToRegister: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onSuccess, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onSuccess();
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        setError('Invalid email or password.');
      } else if (error.code === 'auth/invalid-credential') {
        setError('Invalid credentials. Please check your email and password.');
      }
       else {
        setError('Failed to log in. Please try again.');
      }
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold text-center text-text-primary mb-6">Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full bg-base-100 border border-base-300 rounded-md p-3 text-text-primary focus:ring-accent focus:border-accent"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full bg-base-100 border border-base-300 rounded-md p-3 text-text-primary focus:ring-accent focus:border-accent"
          required
        />
        <Button type="submit" isLoading={isLoading} className="w-full">
          Login
        </Button>
        {error && <p className="text-red-500 text-sm text-center mt-2">{error}</p>}
      </form>
      <p className="mt-4 text-center text-sm text-text-secondary">
        Don't have an account?{' '}
        <button onClick={onSwitchToRegister} className="text-accent hover:underline">
          Register
        </button>
      </p>
    </Card>
  );
};

export default LoginPage;
