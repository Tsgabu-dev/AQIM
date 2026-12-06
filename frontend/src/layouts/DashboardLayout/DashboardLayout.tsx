
import { useEffect, useState, type ReactNode } from 'react';
import axios from 'axios';

import Sidebar from './Sidebar';
import Topbar from './Topbar';

import { getMyProfile } from '../../services/user.service';
import { useAuthStore } from '../../stores/auth.store';

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
}

export default function DashboardLayout({
  children,
  title = 'Dashboard',
}: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const accessToken = useAuthStore((state) => state.accessToken);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    if (!accessToken) return;

    let isActive = true;

    const loadProfile = async () => {
      try {
        const user = await getMyProfile();

        if (isActive) {
          setUser(user);
        }
      } catch (error) {
        if (!isActive) return;

        console.error('Failed to load user profile:', error);

        if (axios.isAxiosError(error) && error.response?.status === 401) {
          logout();
        }
      }
    };

    void loadProfile();

    return () => {
      isActive = false;
    };
  }, [accessToken, setUser, logout]);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setCollapsed(!collapsed)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={title}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
