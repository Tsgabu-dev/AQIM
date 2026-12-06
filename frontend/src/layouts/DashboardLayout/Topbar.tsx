import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Bell,
  ChevronDown,
  HelpCircle,
  Menu,
  Search,
  Settings,
  User,
  LogOut,
} from 'lucide-react';

import { useAuthStore } from '../../stores/auth.store';

interface TopbarProps {
  onOpenMobileMenu: () => void;
  title?: string;
}

export default function Topbar({
  onOpenMobileMenu,
  title = 'Dashboard',
}: TopbarProps) {
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const displayName = user?.name?.trim() || user?.email || 'AQIM User';

  const initials = displayName
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  const handleSignOut = () => {
    logout();
    setProfileOpen(false);
    navigate('/login', { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation"
          className="rounded-md p-2 text-muted hover:bg-background lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-semibold text-brand-900">
            {title}
          </h1>

          <p className="hidden text-xs text-muted sm:block">
            Welcome back to AQIM
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            placeholder="Search anything..."
            className="w-52 rounded-md border border-border bg-background py-2 pl-9 pr-3 text-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 lg:w-64"
          />
        </div>

        {/* Help */}
        <button
          type="button"
          aria-label="Help"
          className="hidden rounded-md p-2 text-muted transition hover:bg-background hover:text-brand-900 sm:block"
        >
          <HelpCircle size={20} />
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-md p-2 text-muted transition hover:bg-background hover:text-brand-900"
        >
          <Bell size={20} />

          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-accent-500" />
        </button>

        {/* Profile */}
        <div className="relative border-l border-border pl-3 sm:pl-4">
          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
            className="flex items-center gap-2 rounded-md p-1.5 transition hover:bg-background"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-sm font-semibold text-white">
              {initials || 'U'}
            </div>

            <div className="hidden text-left sm:block">
              <p className="max-w-36 truncate text-sm font-semibold text-brand-900">
                {displayName}
              </p>

              <p className="max-w-36 truncate text-xs text-muted">
                {user?.email || 'Loading profile...'}
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-muted transition-transform sm:block ${
                profileOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Profile dropdown */}
          {profileOpen && (
            <div className="absolute right-0 top-12 w-52 rounded-lg border border-border bg-white py-2 shadow-lg">
              <button
                type="button"
                onClick={() => {
                setProfileOpen(false);
                navigate('/profile');
                }}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-brand-900 hover:bg-background"
             >
              <User size={17} />
              My Profile
              </button>

              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-brand-900 hover:bg-background"
              >
                <Settings size={17} />
                Account Settings
              </button>

              <div className="my-2 border-t border-border" />

              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={17} />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}