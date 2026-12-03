import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.tsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="card mx-auto max-w-md">
      <h1 className="page-title">Login</h1>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <label className="block text-sm">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
          />
        </label>
        <label className="block text-sm">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />
        </label>
        {error && <p className="alert-error text-sm">{error}</p>}
        <button className="btn-primary w-full">
          Login
        </button>
      </form>
      <div className="mt-4 flex justify-between text-sm">
        <Link to="/register" className="text-brand-600 hover:underline">
          Create an account
        </Link>
        <Link to="/forgot-password" className="text-brand-600 hover:underline">
          Forgot password?
        </Link>
      </div>
      <div className="mt-4 rounded bg-slate-50 p-3 text-xs text-slate-500">
        Demo accounts — customer: customer@parcelpro.test / Customer123! ·
        operator: op.dhaka@parcelpro.test / Operator123! · admin:
        admin@parcelpro.test / Admin123!
      </div>
    </div>
  );
}
