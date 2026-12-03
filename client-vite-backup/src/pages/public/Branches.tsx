import { useEffect, useState } from 'react';
import { api, type Branch } from '../../api/client.ts';

export default function BranchList() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.get<Branch[]>(`/branches${q ? `?q=${encodeURIComponent(q)}` : ''}`);
        setBranches(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load branches');
      }
    };
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="space-y-4">
      <h1 className="page-title">Our branches</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by name, code, area or district…"
        className="input max-w-md"
      />
      {error && <p className="alert-error">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {branches.map((b) => (
          <div key={b._id} className="card">
            <div className="flex items-center justify-between">
              <h2 className="font-bold">{b.name}</h2>
              <span className="badge bg-slate-100 text-slate-700">
                {b.code}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {b.area}, {b.district} — {b.division} Division
            </p>
            <p className="mt-1 text-sm text-slate-500">{b.address}</p>
            {!b.active && (
              <p className="mt-1 text-sm font-semibold text-red-600">Temporarily closed</p>
            )}
          </div>
        ))}
        {branches.length === 0 && !error && (
          <p className="text-slate-500">No branches match your search.</p>
        )}
      </div>
    </div>
  );
}
