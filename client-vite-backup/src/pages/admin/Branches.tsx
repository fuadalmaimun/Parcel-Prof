import { useEffect, useState } from 'react';
import { api, type Branch } from '../../api/client.ts';

export default function AdminBranches() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    code: '',
    name: '',
    district: '',
    division: '',
    address: '',
    area: '',
  });

  const load = async () => {
    try {
      setBranches(await api.get<Branch[]>('/branches?includeInactive=true'));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load branches');
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await api.post('/branches', form);
      setForm({ code: '', name: '', district: '', division: '', address: '', area: '' });
      setMessage('Branch created.');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Create failed');
    }
  };

  const toggle = async (b: Branch) => {
    await api.patch(`/branches/${b._id}`, { active: !b.active });
    await load();
  };

  const remove = async (b: Branch) => {
    if (!window.confirm(`Delete branch ${b.name}?`)) return;
    try {
      await api.del(`/branches/${b._id}`);
      setMessage('Branch deleted.');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value });

  return (
    <div className="space-y-4">
      <h1 className="page-title">Branches</h1>
      {error && <p className="alert-error">{error}</p>}
      {message && <p className="alert-success">{message}</p>}

      <form onSubmit={create} className="card">
        <h2 className="font-bold">Add a branch</h2>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {(['code', 'name', 'district', 'division', 'address', 'area'] as const).map((k) => (
            <input
              key={k}
              required
              value={form[k]}
              onChange={set(k)}
              placeholder={k[0].toUpperCase() + k.slice(1)}
              className="input"
            />
          ))}
        </div>
        <button className="mt-3 btn-primary btn-sm">
          Create branch
        </button>
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {branches.map((b) => (
          <div key={b._id} className="card">
            <div className="flex items-center justify-between">
              <h2 className="font-bold">{b.name}</h2>
              <span className="badge bg-slate-100 text-slate-700">{b.code}</span>
            </div>
            <p className="text-sm text-slate-600">{b.area}, {b.district} — {b.division}</p>
            <p className="text-sm text-slate-500">{b.address}</p>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => toggle(b)}
                className={`rounded px-3 py-1 text-sm font-semibold ${b.active ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}
              >
                {b.active ? 'Deactivate' : 'Activate'}
              </button>
              <button onClick={() => remove(b)} className="rounded bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
