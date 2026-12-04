import { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  SlidersHorizontal,
  Building2,
  MapPin,
  CalendarDays,
  Users,
  MoreHorizontal,
  FolderKanban,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout/DashboardLayout';
import CreateProjectModal, {
  type CreateProjectData,
} from './CreateProjectModal';

type ProjectStatus = 'On Track' | 'In Progress' | 'At Risk' | 'Completed';

interface Project {
  id: number;
  name: string;
  location: string;
  manager: string;
  progress: number;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  teamSize: number;
}

const initialProjects: Project[] = [
  {
    id: 1,
    name: 'Addis Commercial Tower',
    location: 'Bole, Addis Ababa',
    manager: 'Abebe Tadesse',
    progress: 78,
    status: 'On Track',
    startDate: 'Jan 15, 2026',
    endDate: 'Dec 20, 2026',
    teamSize: 32,
  },
  {
    id: 2,
    name: 'Bole Logistics Hub',
    location: 'Bole, Addis Ababa',
    manager: 'Mekdes Alemu',
    progress: 52,
    status: 'In Progress',
    startDate: 'Mar 10, 2026',
    endDate: 'Feb 15, 2027',
    teamSize: 24,
  },
  {
    id: 3,
    name: 'Hawassa Medical Annex',
    location: 'Hawassa, Sidama',
    manager: 'Dawit Gebre',
    progress: 34,
    status: 'At Risk',
    startDate: 'Feb 01, 2026',
    endDate: 'Nov 30, 2026',
    teamSize: 18,
  },
  {
    id: 4,
    name: 'Mekelle Residential Complex',
    location: 'Mekelle, Tigray',
    manager: 'Samuel Tesfay',
    progress: 100,
    status: 'Completed',
    startDate: 'Jun 01, 2025',
    endDate: 'Aug 15, 2026',
    teamSize: 28,
  },
  {
    id: 5,
    name: 'Adama Industrial Warehouse',
    location: 'Adama, Oromia',
    manager: 'Hana Bekele',
    progress: 61,
    status: 'On Track',
    startDate: 'Apr 05, 2026',
    endDate: 'Mar 10, 2027',
    teamSize: 21,
  },
  {
    id: 6,
    name: 'Dire Dawa Office Building',
    location: 'Dire Dawa',
    manager: 'Yonas Haile',
    progress: 15,
    status: 'In Progress',
    startDate: 'Sep 01, 2026',
    endDate: 'Jul 30, 2027',
    teamSize: 15,
  },
];

const statusStyles: Record<ProjectStatus, string> = {
  'On Track': 'bg-green-50 text-green-700',
  'In Progress': 'bg-blue-50 text-blue-700',
  'At Risk': 'bg-amber-50 text-amber-700',
  Completed: 'bg-slate-100 text-slate-700',
};

export default function Projects() {
  const [projectList, setProjectList] = useState(initialProjects);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Create a new project and add it to the project list.
  function handleCreateProject(data: CreateProjectData) {
    const newProject: Project = {
      id: Date.now(),
      name: data.name,
      location: data.location,
      manager: 'Current User',
      progress: 0,
      status: 'In Progress',
      startDate: data.startDate,
      endDate: data.endDate,
      teamSize: 1,
    };

    setProjectList((current) => [newProject, ...current]);
    setSearch('');
    setStatusFilter('All');
    setCreateModalOpen(false);
  }

  // Search and filter projects.
  const filteredProjects = useMemo(() => {
    return projectList.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.location.toLowerCase().includes(search.toLowerCase()) ||
        project.manager.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter, projectList]);

  // Calculate project statistics.
  const completedCount = projectList.filter(
    (project) => project.status === 'Completed',
  ).length;

  const activeCount = projectList.filter(
    (project) => project.status !== 'Completed',
  ).length;

  const atRiskCount = projectList.filter(
    (project) => project.status === 'At Risk',
  ).length;

  return (
    <DashboardLayout title="Projects">
      <div className="space-y-6">

        {/* Page heading */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-brand-900">
              Projects Management
            </h2>
            <p className="mt-1 text-sm text-muted">
              Manage, monitor, and track all your construction projects.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCreateModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-md bg-brand-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-800"
          >
            <Plus size={18} />
            Create Project
          </button>
        </section>

        {/* Summary cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Projects"
            value={projectList.length}
            icon={<FolderKanban size={21} />}
            style="bg-blue-50 text-blue-600"
          />

          <SummaryCard
            title="Active Projects"
            value={activeCount}
            icon={<Building2 size={21} />}
            style="bg-green-50 text-green-600"
          />

          <SummaryCard
            title="Completed Projects"
            value={completedCount}
            icon={<CalendarDays size={21} />}
            style="bg-purple-50 text-purple-600"
          />

          <SummaryCard
            title="Projects At Risk"
            value={atRiskCount}
            icon={<SlidersHorizontal size={21} />}
            style="bg-amber-50 text-amber-600"
          />
        </section>

        {/* Search and filters */}
        <section className="flex flex-col gap-3 rounded-xl border border-border bg-white p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by project name, location, or manager..."
              className="w-full rounded-md border border-border bg-background py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-md border border-border bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-accent-500"
          >
            <option value="All">All Statuses</option>
            <option value="On Track">On Track</option>
            <option value="In Progress">In Progress</option>
            <option value="At Risk">At Risk</option>
            <option value="Completed">Completed</option>
          </select>
        </section>

        {/* Project count */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-brand-900">
            All Projects
          </h3>
          <p className="text-sm text-muted">
            Showing {filteredProjects.length} of {projectList.length} projects
          </p>
        </div>

        {/* Project cards */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-900 text-white">
                    <Building2 size={21} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-brand-900">
                      {project.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                      <MapPin size={13} />
                      {project.location}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label={`More options for ${project.name}`}
                  className="rounded-md p-2 text-muted transition hover:bg-background"
                >
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-muted">Project status</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted">
                    Overall progress
                  </span>
                  <span className="text-sm font-bold text-brand-900">
                    {project.progress}%
                  </span>
                </div>

                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-valuenow={project.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${project.name} progress`}
                >
                  <div
                    className="h-full rounded-full bg-accent-500 transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4">
                <div>
                  <p className="text-xs text-muted">Project Manager</p>
                  <p className="mt-1 text-sm font-medium text-brand-900">
                    {project.manager}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted">Team Size</p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-medium text-brand-900">
                    <Users size={14} />
                    {project.teamSize} Members
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-xs text-muted">Expected Completion</p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-medium text-brand-900">
                    <CalendarDays size={14} />
                    {project.endDate}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="mt-5 w-full rounded-md border border-border py-2.5 text-sm font-semibold text-brand-900 transition hover:border-brand-900 hover:bg-brand-900 hover:text-white"
              >
                View Project Details
              </button>
            </article>
          ))}
        </section>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="rounded-xl border border-border bg-white px-5 py-12 text-center">
            <FolderKanban
              size={36}
              className="mx-auto text-muted"
            />
            <h3 className="mt-4 font-semibold text-brand-900">
              No projects found
            </h3>
            <p className="mt-1 text-sm text-muted">
              Try changing your search or status filter.
            </p>
          </div>
        )}

        {/* Create project modal */}
        {createModalOpen && (
          <CreateProjectModal
            onClose={() => setCreateModalOpen(false)}
            onSubmit={handleCreateProject}
          />
        )}

      </div>
    </DashboardLayout>
  );
}

interface SummaryCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  style: string;
}

function SummaryCard({
  title,
  value,
  icon,
  style,
}: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-brand-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-lg p-3 ${style}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
