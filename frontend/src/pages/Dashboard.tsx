
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ClipboardList,
  HardHat,
  MoreHorizontal,
  TrendingUp,
} from 'lucide-react';

import DashboardLayout from '../layouts/DashboardLayout/DashboardLayout';

const stats = [
  {
    title: 'Total Projects',
    value: '24',
    change: '+12%',
    description: 'Compared to last month',
    icon: Building2,
    iconStyle: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Active Projects',
    value: '16',
    change: '+8%',
    description: 'Currently in progress',
    icon: HardHat,
    iconStyle: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Completed Tasks',
    value: '248',
    change: '+18%',
    description: 'Tasks completed this month',
    icon: CheckCircle2,
    iconStyle: 'bg-green-50 text-green-600',
  },
  {
    title: 'Pending Tasks',
    value: '38',
    change: '-5%',
    description: 'Awaiting completion',
    icon: ClipboardList,
    iconStyle: 'bg-purple-50 text-purple-600',
  },
];

const projects = [
  {
    name: 'Addis Commercial Tower',
    location: 'Bole, Addis Ababa',
    progress: 78,
    status: 'On Track',
    color: 'bg-green-500',
  },
  {
    name: 'Bole Logistics Hub',
    location: 'Bole, Addis Ababa',
    progress: 52,
    status: 'In Progress',
    color: 'bg-blue-500',
  },
  {
    name: 'Hawassa Medical Annex',
    location: 'Hawassa, Sidama',
    progress: 34,
    status: 'At Risk',
    color: 'bg-amber-500',
  },
];

const activities = [
  {
    title: 'Project milestone completed',
    detail: 'Addis Commercial Tower',
    time: '25 minutes ago',
    color: 'bg-green-500',
  },
  {
    title: 'New task assigned',
    detail: 'Electrical installation',
    time: '1 hour ago',
    color: 'bg-blue-500',
  },
  {
    title: 'Project document uploaded',
    detail: 'Bole Logistics Hub',
    time: '3 hours ago',
    color: 'bg-amber-500',
  },
];

function Dashboard() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">

        {/* Welcome section */}
        <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-brand-900">
              Welcome back, Admin!
            </h2>
            <p className="mt-1 text-sm text-muted">
              Here's what's happening across your construction projects.
            </p>
          </div>

          <button className="flex items-center justify-center gap-2 rounded-md bg-brand-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-800">
            <Building2 size={17} />
            Create Project
          </button>
        </section>

        {/* KPI cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-border bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted">
                      {stat.title}
                    </p>
                    <h3 className="mt-3 text-3xl font-bold text-brand-900">
                      {stat.value}
                    </h3>
                  </div>

                  <div className={`rounded-lg p-3 ${stat.iconStyle}`}>
                    <Icon size={21} />
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs">
                  <span className="flex items-center gap-1 font-semibold text-green-600">
                    <TrendingUp size={14} />
                    {stat.change}
                  </span>
                  <span className="text-muted">{stat.description}</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Projects and task overview */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Project progress */}
          <div className="rounded-xl border border-border bg-white p-5 xl:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-brand-900">
                  Project Progress
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Overview of your ongoing projects
                </p>
              </div>

              <button className="text-sm font-medium text-accent-600 hover:underline">
                View all
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {projects.map((project) => (
                <div key={project.name}>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-sm font-semibold text-brand-900">
                        {project.name}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {project.location}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-brand-900">
                        {project.progress}%
                      </span>
                      <span className="rounded-full bg-background px-2.5 py-1 text-xs text-muted">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${project.color}`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Task overview */}
          <div className="rounded-xl border border-border bg-white p-5">
            <h3 className="font-semibold text-brand-900">
              Task Overview
            </h3>
            <p className="mt-1 text-xs text-muted">
              Current task distribution
            </p>

            <div className="my-7 flex justify-center">
              <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full border-[14px] border-green-100">
                <span className="text-3xl font-bold text-brand-900">
                  248
                </span>
                <span className="text-xs text-muted">
                  Completed
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  Completed
                </span>
                <span className="font-semibold text-brand-900">248</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                  In Progress
                </span>
                <span className="font-semibold text-brand-900">64</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  Pending
                </span>
                <span className="font-semibold text-brand-900">38</span>
              </div>
            </div>
          </div>
        </section>

        {/* Recent projects and activity */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Recent projects */}
          <div className="overflow-hidden rounded-xl border border-border bg-white xl:col-span-2">
            <div className="flex items-center justify-between p-5">
              <div>
                <h3 className="font-semibold text-brand-900">
                  Recent Projects
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Recently updated construction projects
                </p>
              </div>

              <button
                aria-label="More project options"
                className="rounded-md p-2 text-muted hover:bg-background"
              >
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-background text-xs text-muted">
                  <tr>
                    <th className="px-5 py-3 font-medium">Project</th>
                    <th className="px-5 py-3 font-medium">Progress</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {projects.map((project) => (
                    <tr key={project.name}>
                      <td className="px-5 py-4">
                        <p className="font-medium text-brand-900">
                          {project.name}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {project.location}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-medium text-brand-900">
                        {project.progress}%
                      </td>

                      <td className="px-5 py-4">
                        <span className="whitespace-nowrap rounded-full bg-background px-2.5 py-1 text-xs text-muted">
                          {project.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent activity */}
          <div className="rounded-xl border border-border bg-white p-5">
            <h3 className="font-semibold text-brand-900">
              Recent Activity
            </h3>
            <p className="mt-1 text-xs text-muted">
              Latest workspace updates
            </p>

            <div className="mt-6 space-y-6">
              {activities.map((activity) => (
                <div key={activity.title} className="flex gap-3">
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${activity.color}`}
                  />

                  <div>
                    <p className="text-sm font-medium text-brand-900">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {activity.detail}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-muted">
                      <Clock3 size={12} />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming deadlines */}
        <section className="rounded-xl border border-border bg-white p-5">
          <div className="flex items-center gap-2">
            <CalendarDays size={19} className="text-accent-600" />
            <h3 className="font-semibold text-brand-900">
              Upcoming Deadlines
            </h3>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-3 rounded-lg bg-background p-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-brand-900">
                Foundation inspection
              </p>
              <p className="mt-1 text-xs text-muted">
                Addis Commercial Tower
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-amber-600">
                Due in 2 days
              </span>
              <button
                aria-label="View deadline"
                className="rounded-md p-2 text-muted hover:bg-white"
              >
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
