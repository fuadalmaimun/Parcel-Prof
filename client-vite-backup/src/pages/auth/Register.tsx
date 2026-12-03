import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.tsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/customer/parcels');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    }
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <div className="card mx-auto max-w-md">
      <h1 className="page-title">Create a customer account</h1>
      <p className="mt-1 text-sm text-slate-500">
        Only customers register here. Operators and admins are created by an admin.
      </p>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <label className="block text-sm">
          Full name
          <input required value={form.name} onChange={set('name')} className="input" />
        </label>
        <label className="block text-sm">
          Email
          <input type="email" required value={form.email} onChange={set('email')} className="input" />
        </label>
        <label className="block text-sm">
          Phone
          <input required value={form.phone} onChange={set('phone')} className="input" />
        </label>
        <label className="block text-sm">
          Password (min 6 characters)
          <input type="password" required minLength={6} value={form.password} onChange={set('password')} className="input" />
        </label>
        {error && <p className="alert-error text-sm">{error}</p>}
        <button className="btn-primary w-full">
          Register
        </button>
      </form>
      <p className="mt-4 text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
