import { NavLink } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Building2,
  CalendarDays,
  CheckSquare,
  ChevronLeft,
  FileText,
  LayoutDashboard,
  Mail,
  Settings,
  Users,
  X,
  Bell,
  UserRound,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

const navigationGroups = [
  {
    title: 'Operations',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
      { label: 'Projects', icon: Building2, href: '/projects' },
      { label: 'Tasks', icon: CheckSquare, href: '/tasks' },
      { label: 'Planning & Scheduling', icon: CalendarDays, href: '#planning' },
    ],
  },
  {
    title: 'Organization',
    items: [
      { label: 'Company Management', icon: Building2, href: '/companies' },
      { label: 'Team Members', icon: Users, href: '#team' },
      { label: 'Invitations', icon: Mail, href: '#invitations' },
      { label: 'Documents', icon: FileText, href: '#documents' },
      { label: 'My Profile', icon: UserRound, href: '/profile' },
    ],
  },
  {
    title: 'Insights & System',
    items: [
      { label: 'Reports & Analytics', icon: BarChart3, href: '#reports' },
      { label: 'Notifications', icon: Bell, href: '#notifications' },
      { label: 'Settings', icon: Settings, href: '#settings' },
    ],
  },
];

export default function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-brand-950/60 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          bg-brand-950 text-white
          border-r border-brand-800
          transition-all duration-300
          lg:sticky lg:top-0 lg:h-screen lg:translate-x-0
          ${collapsed ? 'w-20' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-brand-800 px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-500 text-brand-950">
              <Building2 size={21} strokeWidth={2.3} />
            </div>

            {!collapsed && (
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-wide">
                  AQIM
                </span>
                <span className="text-[10px] text-slate-400">
                  Enterprise SaaS
                </span>
              </div>
            )}
          </div>

          {/* Desktop collapse */}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Toggle sidebar"
            className="hidden rounded-md p-1.5 text-slate-400 transition-colors hover:bg-brand-800 hover:text-white lg:block"
          >
            <ChevronLeft
              size={19}
              className={collapsed ? 'rotate-180' : ''}
            />
          </button>

          {/* Mobile close */}
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="rounded-md p-1.5 text-slate-400 hover:bg-brand-800 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex-1 space-y-6 overflow-y-auto px-3 py-6"
        >
          {navigationGroups.map((group) => (
            <div key={group.title}>
              {!collapsed && (
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {group.title}
                </p>
              )}

              <div className="space-y-1">
                {group.items.map((item) => {

                  return (
                    
                  <NavLink
                    key={item.label}
                    to={item.href}
                    onClick={onCloseMobile}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) => `
                      flex items-center gap-3 rounded-md px-3 py-2.5
                      text-sm font-medium transition-colors
                      ${
                        isActive
                          ? 'border-l-2 border-accent-500 bg-brand-800 text-white'
                          : 'text-slate-400 hover:bg-brand-800 hover:text-white'
                      }
                    `}
                  >
                    {({ isActive }) => {
                      const Icon = item.icon;

                      return (
                        <>
                          <Icon
                            size={19}
                            className={`shrink-0 ${isActive ? 'text-accent-500' : ''}`}
                          />

                          {!collapsed && (
                            <span className="truncate">{item.label}</span>
                          )}

                          {!collapsed && item.label === 'Notifications' && (
                            <span className="ml-auto rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-bold text-brand-950">
                              4
                            </span>
                          )}
                        </>
                      );
                    }}
                  </NavLink>

                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar footer */}
        {!collapsed && (
          <div className="border-t border-brand-800 p-4">
            <div className="rounded-md bg-brand-900 p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">
                  Workspace
                </span>
                <Activity size={15} className="text-green-400" />
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Construction management
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
