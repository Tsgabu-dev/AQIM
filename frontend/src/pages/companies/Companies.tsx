import { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Search,
  Building2,
  Users,
  CheckCircle2,
  PauseCircle,
  Pencil,
  Power,
  RefreshCw,
  X,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout/DashboardLayout';

import {
  getMyCompanies,
  createCompany,
  updateCompany,
  suspendCompany,
  activateCompany,
} from '../../services/company.service';

import type {
  Company,
  CreateCompanyPayload,
} from '../../types/company';

export default function Companies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Load companies when the page mounts.
  useEffect(() => {
    let isActive = true;

    const fetchCompanies = async () => {
      try {
        setError('');

        const data = await getMyCompanies();

        if (isActive) {
          setCompanies(data);
        }
      } catch {
        if (isActive) {
          setError('Unable to load companies. Please try again.');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void fetchCompanies();

    return () => {
      isActive = false;
    };
  }, []);

  // Reusable company loading function for refreshing the list.
  async function loadCompanies() {
    try {
      setError('');

      const data = await getMyCompanies();
      setCompanies(data);
    } catch {
      setError('Unable to refresh companies. Please try again.');
    }
  }

  // Search companies.
  const filteredCompanies = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return companies;
    }

    return companies.filter(
      (company) =>
        company.name.toLowerCase().includes(query) ||
        company.slug.toLowerCase().includes(query) ||
        (company.description ?? '').toLowerCase().includes(query),
    );
  }, [companies, search]);

  // Calculate company statistics.
  const activeCount = companies.filter(
    (company) => company.status === 'ACTIVE',
  ).length;

  const suspendedCount = companies.filter(
    (company) => company.status === 'SUSPENDED',
  ).length;

  // Create or update a company.
  async function handleSubmit(data: CreateCompanyPayload) {
    try {
      setSubmitting(true);
      setError('');
      setSuccess('');

      if (editingCompany) {
        await updateCompany(editingCompany.id, data);
        setSuccess('Company information updated successfully.');
      } else {
        await createCompany(data);
        setSuccess('Company created successfully.');
      }

      setModalOpen(false);
      setEditingCompany(null);

      await loadCompanies();
    } catch {
      setError(
        'The operation failed. Please check your information and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Suspend or activate a company.
  async function handleStatusChange(company: Company) {
    const action =
      company.status === 'ACTIVE' ? 'suspend' : 'activate';

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${company.name}?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setError('');
      setSuccess('');

      if (company.status === 'ACTIVE') {
        await suspendCompany(company.id);
        setSuccess('Company suspended successfully.');
      } else {
        await activateCompany(company.id);
        setSuccess('Company activated successfully.');
      }

      await loadCompanies();
    } catch {
      setError(
        `Unable to ${action} this company. Please try again.`,
      );
    }
  }

  function openCreateModal() {
    setEditingCompany(null);
    setModalOpen(true);
  }

  function openEditModal(company: Company) {
    setEditingCompany(company);
    setModalOpen(true);
  }

  return (
    <DashboardLayout title="Company Management">
      <div className="space-y-6">
        {/* Page heading */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-brand-900">
              Company Management
            </h2>

            <p className="mt-1 text-sm text-muted">
              Manage your construction companies and organization details.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="flex items-center justify-center gap-2 rounded-md bg-brand-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-800"
          >
            <Plus size={18} />
            Create Company
          </button>
        </section>

        {/* Summary cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            title="Total Companies"
            value={companies.length}
            icon={<Building2 size={21} />}
            style="bg-blue-50 text-blue-600"
          />

          <SummaryCard
            title="Active Companies"
            value={activeCount}
            icon={<CheckCircle2 size={21} />}
            style="bg-green-50 text-green-600"
          />

          <SummaryCard
            title="Suspended Companies"
            value={suspendedCount}
            icon={<PauseCircle size={21} />}
            style="bg-amber-50 text-amber-600"
          />
        </section>

        {/* Success message */}
        {success && (
          <div
            role="status"
            className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
          >
            {success}
          </div>
        )}

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Search */}
        <section className="rounded-xl border border-border bg-white p-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by company name, slug, or description..."
              className="w-full rounded-md border border-border bg-background py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
            />
          </div>
        </section>

        {/* Company list */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-brand-900">
              Your Companies
            </h3>

            <p className="text-sm text-muted">
              Showing {filteredCompanies.length} of {companies.length}
            </p>
          </div>

          {loading ? (
            <div className="rounded-xl border border-border bg-white p-12 text-center">
              <RefreshCw
                size={28}
                className="mx-auto animate-spin text-brand-900"
              />

              <p className="mt-3 text-sm text-muted">
                Loading companies...
              </p>
            </div>
          ) : filteredCompanies.length === 0 ? (
            <div className="rounded-xl border border-border bg-white px-5 py-12 text-center">
              <Building2
                size={36}
                className="mx-auto text-muted"
              />

              <h3 className="mt-4 font-semibold text-brand-900">
                {search ? 'No companies found' : 'No companies yet'}
              </h3>

              <p className="mt-1 text-sm text-muted">
                {search
                  ? 'Try changing your search.'
                  : 'Create your first company to get started.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
              {filteredCompanies.map((company) => (
                <CompanyCard
                  key={company.id}
                  company={company}
                  onEdit={() => openEditModal(company)}
                  onStatusChange={() =>
                    void handleStatusChange(company)
                  }
                />
              ))}
            </div>
          )}
        </section>

        {/* Create and edit modal */}
        {modalOpen && (
          <CompanyModal
            company={editingCompany}
            submitting={submitting}
            onClose={() => {
              if (submitting) {
                return;
              }

              setModalOpen(false);
              setEditingCompany(null);
            }}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </DashboardLayout>
  );
}

// Summary card component.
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
          <p className="text-sm font-medium text-muted">
            {title}
          </p>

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

// Company card component.
interface CompanyCardProps {
  company: Company;
  onEdit: () => void;
  onStatusChange: () => void;
}

function CompanyCard({
  company,
  onEdit,
  onStatusChange,
}: CompanyCardProps) {
  const isActive = company.status === 'ACTIVE';

  return (
    <article className="rounded-xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-900 text-white">
            <Building2 size={21} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-brand-900">
              {company.name}
            </h3>

            <p className="mt-1 truncate text-xs text-muted">
              {company.slug}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
            isActive
              ? 'bg-green-50 text-green-700'
              : 'bg-amber-50 text-amber-700'
          }`}
        >
          {company.status}
        </span>
      </div>

      <p className="mt-5 min-h-12 text-sm leading-6 text-muted">
        {company.description ||
          'No company description provided.'}
      </p>

      <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
        <Users size={15} />
        <span>Company workspace</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center justify-center gap-2 rounded-md border border-border py-2.5 text-sm font-medium text-brand-900 transition hover:bg-background"
        >
          <Pencil size={15} />
          Edit
        </button>

        <button
          type="button"
          onClick={onStatusChange}
          className={`flex items-center justify-center gap-2 rounded-md py-2.5 text-sm font-medium transition ${
            isActive
              ? 'border border-amber-200 text-amber-700 hover:bg-amber-50'
              : 'border border-green-200 text-green-700 hover:bg-green-50'
          }`}
        >
          <Power size={15} />
          {isActive ? 'Suspend' : 'Activate'}
        </button>
      </div>
    </article>
  );
}

// Create and edit company modal.
interface CompanyModalProps {
  company: Company | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (data: CreateCompanyPayload) => Promise<void>;
}

function CompanyModal({
  company,
  submitting,
  onClose,
  onSubmit,
}: CompanyModalProps) {
  const [name, setName] = useState(company?.name ?? '');

  const [description, setDescription] = useState(
    company?.description ?? '',
  );

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    await onSubmit({
      name: name.trim(),
      description: description.trim() || undefined,
    });
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-950/60 p-4"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget &&
          !submitting
        ) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="company-modal-title"
        className="w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-border p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-50 p-2.5 text-accent-600">
              <Building2 size={21} />
            </div>

            <div>
              <h2
                id="company-modal-title"
                className="font-semibold text-brand-900"
              >
                {company
                  ? 'Edit Company'
                  : 'Create New Company'}
              </h2>

              <p className="mt-1 text-xs text-muted">
                {company
                  ? 'Update your company information.'
                  : 'Enter your construction company details.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close form"
            className="rounded-md p-2 text-muted transition hover:bg-background disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-5"
        >
          <div>
            <label
              htmlFor="company-name"
              className="mb-2 block text-sm font-medium text-brand-900"
            >
              Company Name *
            </label>

            <input
              id="company-name"
              required
              minLength={1}
              maxLength={180}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. AQIM Construction PLC"
              className="w-full rounded-md border border-border px-3 py-2.5 text-sm outline-none focus:border-accent-500"
            />
          </div>

          <div>
            <label
              htmlFor="company-description"
              className="mb-2 block text-sm font-medium text-brand-900"
            >
              Company Description
            </label>

            <textarea
              id="company-description"
              rows={4}
              maxLength={500}
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Describe your construction company..."
              className="w-full resize-y rounded-md border border-border px-3 py-2.5 text-sm outline-none focus:border-accent-500"
            />

            <p className="mt-1 text-right text-xs text-muted">
              {description.length}/500
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-brand-900 transition hover:bg-background disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting || !name.trim()}
              className="rounded-md bg-brand-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? 'Saving...'
                : company
                  ? 'Save Changes'
                  : 'Create Company'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
