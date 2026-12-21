import { useState } from 'react';
import { ArrowRight, Shield, ShoppingBag, Store } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { CATEGORIES } from '../data/seedData';
import { ProductCategory, UserRole } from '../types/portal';

export function AuthPage() {
  const { loginDemoRole, loginWithEmail, registerUser, currentUser, logout, navigate } =
    usePortal();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole>('customer');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Vijayapura');
  const [businessName, setBusinessName] = useState('');
  const [businessCategory, setBusinessCategory] = useState<ProductCategory>('Grocery');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your account email address.');
      return;
    }
    setError('');
    const ok = loginWithEmail(email, role);
    if (!ok) {
      setError(
        'No matching demo account found. Try one of the Quick Demo buttons on the right or register a new account.'
      );
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Name, email, and mobile number are required.');
      return;
    }
    if (role === 'seller' && !businessName.trim()) {
      setError('Please enter your business name to create a seller store.');
      return;
    }
    setError('');
    const res = registerUser({
      name,
      email,
      phone,
      role,
      location,
      businessName,
      businessCategory,
    });
    if (!res.ok) setError(res.message);
  };

  const roleCards: Array<{
    id: UserRole;
    title: string;
    desc: string;
    sampleEmail: string;
    icon: typeof Store;
  }> = [
    {
      id: 'customer',
      title: 'Customer Demo',
      desc: 'Browse local shops, add to cart, try demo UPI checkout, and view orders.',
      sampleEmail: 'ananya.demo@localbizportal.in',
      icon: ShoppingBag,
    },
    {
      id: 'seller',
      title: 'Seller Demo',
      desc: 'Manage your shop products, pricing, orders, and analytics.',
      sampleEmail: 'Register a new seller shop',
      icon: Store,
    },
    {
      id: 'admin',
      title: 'Admin Demo',
      desc: 'Review users, verify businesses, moderate flagged listings, and view logs.',
      sampleEmail: 'admin.demo@localbizportal.in',
      icon: Shield,
    },
  ];

  return (
    <div className="max-w-[1100px] mx-auto px-5 sm:px-6 py-12 lg:py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium text-blue-700">
          Authentication &amp; Role Access · DEMO MODE
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 mt-1">
          Sign in or create a demo account
        </h1>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          This local demonstration stores accounts in your browser without requiring external keys
          or exposing private admin credentials. Connect Supabase Auth or Firebase Auth later for
          production deployment.
        </p>
      </div>

      {currentUser && (
        <div className="mb-8 p-4 rounded-xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-blue-950">
            Currently signed in as <strong>{currentUser.name}</strong> ({currentUser.role}) ·{' '}
            <span className="font-mono text-xs">{currentUser.email}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                navigate(
                  currentUser.role === 'seller'
                    ? 'seller'
                    : currentUser.role === 'admin'
                      ? 'admin'
                      : 'marketplace'
                )
              }
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
            >
              Go to Workspace
            </button>
            <button
              type="button"
              onClick={logout}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Card */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                mode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Register
            </button>
          </div>

          <div className="mb-5">
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Account Role
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['customer', 'seller', 'admin'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 px-3 text-sm font-medium capitalize rounded-lg border transition-colors cursor-pointer ${
                    role === r
                      ? 'border-blue-600 bg-blue-50 text-blue-900'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800">
              {error}
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Account Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    role === 'seller'
                      ? 'seller.demo@localbizportal.in'
                      : role === 'admin'
                        ? 'admin.demo@localbizportal.in'
                        : 'ananya.demo@localbizportal.in'
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                />
              </div>
              <p className="text-xs text-slate-500">
                Password verification is bypassed in local DEMO MODE so reviewers never rely on
                hardcoded credentials. For production, wire Supabase Authentication or Firebase
                Auth.
              </p>
              <button
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
              >
                Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    City / Area
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Vijayapura"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                  />
                </div>
              </div>

              {role === 'seller' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Shop / Business Name
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g., Vijayapura Spice Corner"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Primary Category
                    </label>
                    <select
                      value={businessCategory}
                      onChange={(e) => setBusinessCategory(e.target.value as ProductCategory)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:border-blue-600"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
              >
                Create {role.charAt(0).toUpperCase() + role.slice(1)} Account
              </button>
            </form>
          )}
        </div>

        {/* One-Click Teacher Demo Access */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                One-Click Demo Access
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Fast path for college demonstrations to explore each role immediately.
              </p>
            </div>

            <div className="space-y-3">
              {roleCards.map((rc) => {
                const Icon = rc.icon;
                return (
                  <button
                    key={rc.id}
                    type="button"
                    onClick={() => loginDemoRole(rc.id)}
                    className="w-full text-left p-4 bg-white border border-slate-200 hover:border-blue-600 rounded-xl transition-colors group cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-800 group-hover:bg-blue-50 group-hover:text-blue-700 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{rc.title}</p>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{rc.desc}</p>
                          <p className="text-xs font-mono text-slate-400 mt-1.5">
                            {rc.sampleEmail}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 mt-1" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
