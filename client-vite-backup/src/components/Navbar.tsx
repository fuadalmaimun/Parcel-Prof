import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';

function NavItem({ to, children }: { to: string; children: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-medium transition ${
          isActive
            ? 'bg-white/15 text-white'
            : 'text-brand-100 hover:bg-white/10 hover:text-white'
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const home = user
    ? user.role === 'admin'
      ? '/admin'
      : user.role === 'operator'
        ? '/operator'
        : '/customer/parcels'
    : '/';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = user
    ? user.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '';

  const links = (
    <>
      <NavItem to="/track">Track Parcel</NavItem>
      <NavItem to="/branches">Branches</NavItem>
      <NavItem to="/fee">Delivery Fee</NavItem>
      {user?.role === 'customer' && (
        <>
          <NavItem to="/customer/book">Book Parcel</NavItem>
          <NavItem to="/customer/parcels">My Parcels</NavItem>
          <NavItem to="/customer/payments">Payments</NavItem>
        </>
      )}
      {user?.role === 'operator' && (
        <NavItem to="/operator/parcels">Branch Parcels</NavItem>
      )}
      {user?.role === 'admin' && (
        <>
          <NavItem to="/admin/branches">Branches</NavItem>
          <NavItem to="/admin/users">Users</NavItem>
          <NavItem to="/admin/parcels">Parcels</NavItem>
          <NavItem to="/admin/payments">Payments</NavItem>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 bg-brand-700 shadow-lg shadow-brand-900/20">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5">
        <Link to={home} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-xl">
            📦
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-white">
              ParcelPro
            </span>
            <span className="hidden text-[11px] font-medium text-brand-200 sm:block">
              Bangla Express Courier Ltd.
            </span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex">{links}</nav>

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <Link
                to="/profile"
                className="hidden items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-sm text-white transition hover:bg-white/20 sm:flex"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white">
                  {initials}
                </span>
                <span className="max-w-[120px] truncate font-medium">{user.name}</span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-semibold capitalize">
                  {user.role}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-lg bg-white/15 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/25"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-brand-700 shadow-sm transition hover:bg-brand-50"
              >
                Register
              </Link>
            </>
          )}
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2 text-white transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? (
              <span className="text-xl leading-none">✕</span>
            ) : (
              <span className="text-xl leading-none">☰</span>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-4 pb-4 pt-2 lg:hidden">
          <div className="flex flex-col gap-1" onClick={() => setOpen(false)}>
            {links}
            {user && (
              <Link
                to="/profile"
                className="rounded-lg px-3 py-2 text-sm font-medium text-brand-100 hover:bg-white/10 hover:text-white"
              >
                {user.name} ({user.role}) — Profile
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
