import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import ProtectedRoute from './components/ProtectedRoute.tsx';
import Home from './pages/public/Home.tsx';
import Track from './pages/public/Track.tsx';
import BranchList from './pages/public/Branches.tsx';
import FeePage from './pages/public/Fee.tsx';
import Login from './pages/auth/Login.tsx';
import Register from './pages/auth/Register.tsx';
import ForgotPassword from './pages/auth/ForgotPassword.tsx';
import Profile from './pages/customer/Profile.tsx';
import BookParcel from './pages/customer/BookParcel.tsx';
import MyParcels from './pages/customer/MyParcels.tsx';
import ParcelDetail from './pages/customer/ParcelDetail.tsx';
import MyPayments from './pages/customer/Payments.tsx';
import OperatorDashboard from './pages/operator/Dashboard.tsx';
import OperatorParcels from './pages/operator/Parcels.tsx';
import AdminDashboard from './pages/admin/Dashboard.tsx';
import AdminBranches from './pages/admin/Branches.tsx';
import AdminUsers from './pages/admin/Users.tsx';
import AdminParcels from './pages/admin/Parcels.tsx';
import AdminPayments from './pages/admin/Payments.tsx';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/track" element={<Track />} />
          <Route path="/track/:trackingId" element={<Track />} />
          <Route path="/branches" element={<BranchList />} />
          <Route path="/fee" element={<FeePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/book"
            element={
              <ProtectedRoute roles={['customer']}>
                <BookParcel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/parcels"
            element={
              <ProtectedRoute roles={['customer']}>
                <MyParcels />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/parcels/:id"
            element={
              <ProtectedRoute roles={['customer']}>
                <ParcelDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/payments"
            element={
              <ProtectedRoute roles={['customer']}>
                <MyPayments />
              </ProtectedRoute>
            }
          />

          <Route
            path="/operator"
            element={
              <ProtectedRoute roles={['operator']}>
                <OperatorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/operator/parcels"
            element={
              <ProtectedRoute roles={['operator']}>
                <OperatorParcels />
              </ProtectedRoute>
            }
          />
          <Route
            path="/operator/parcels/:id"
            element={
              <ProtectedRoute roles={['operator']}>
                <ParcelDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/branches"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminBranches />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/parcels"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminParcels />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/parcels/:id"
            element={
              <ProtectedRoute roles={['admin']}>
                <ParcelDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminPayments />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={<p className="p-6 text-center">Page not found.</p>}
          />
        </Routes>
      </main>
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-700 text-base text-white">
                📦
              </span>
              ParcelPro
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
              The online courier platform of Bangla Express Courier Ltd. —
              fast, tracked delivery across all 8 divisions of Bangladesh.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Quick links
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="/track" className="text-slate-600 hover:text-brand-700">
                  Track a parcel
                </a>
              </li>
              <li>
                <a href="/fee" className="text-slate-600 hover:text-brand-700">
                  Delivery fee calculator
                </a>
              </li>
              <li>
                <a href="/branches" className="text-slate-600 hover:text-brand-700">
                  Our branches
                </a>
              </li>
              <li>
                <a href="/register" className="text-slate-600 hover:text-brand-700">
                  Create an account
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Delivery charges
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Dhaka → Dhaka, up to 1 kg — ৳60</li>
              <li>Any other route, up to 1 kg — ৳120</li>
              <li>Each extra kg — +৳20 (partial kg rounds up)</li>
              <li>Cash on Delivery available</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
          ParcelPro — a demo courier platform for Bangla Express Courier Ltd.
        </div>
      </footer>
    </BrowserRouter>
  );
}
