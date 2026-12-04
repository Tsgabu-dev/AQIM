
import { useState, type FormEvent } from 'react';
import { X, Building2 } from 'lucide-react';

export interface CreateProjectData {
  name: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  budget: string;
}

interface CreateProjectModalProps {
  onClose: () => void;
  onSubmit: (data: CreateProjectData) => void;
}

export default function CreateProjectModal({
  onClose,
  onSubmit,
}: CreateProjectModalProps) {
  const [form, setForm] = useState<CreateProjectData>({
    name: '',
    description: '',
    location: '',
    startDate: '',
    endDate: '',
    budget: '',
  });

  const [error, setError] = useState('');

  function handleChange(field: keyof CreateProjectData, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.endDate <= form.startDate) {
      setError('The end date must be after the start date.');
      return;
    }

    setError('');
    onSubmit(form);
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-950/60 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-project-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-border p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-50 p-2.5 text-accent-600">
              <Building2 size={21} />
            </div>
            <div>
              <h2 id="create-project-title" className="font-semibold text-brand-900">
                Create New Project
              </h2>
              <p className="mt-1 text-xs text-muted">
                Enter the construction project information.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="rounded-md p-2 text-muted hover:bg-background"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-brand-900">
              Project Name *
            </label>
            <input
              required
              maxLength={180}
              value={form.name}
              onChange={(event) => handleChange('name', event.target.value)}
              placeholder="e.g. Addis Commercial Tower"
              className="w-full rounded-md border border-border px-3 py-2.5 text-sm outline-none focus:border-accent-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-brand-900">
              Project Description
            </label>
            <textarea
              rows={3}
              maxLength={2000}
              value={form.description}
              onChange={(event) => handleChange('description', event.target.value)}
              placeholder="Describe the project..."
              className="w-full resize-y rounded-md border border-border px-3 py-2.5 text-sm outline-none focus:border-accent-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-brand-900">
              Project Location *
            </label>
            <input
              required
              value={form.location}
              onChange={(event) => handleChange('location', event.target.value)}
              placeholder="City, region, or project address"
              className="w-full rounded-md border border-border px-3 py-2.5 text-sm outline-none focus:border-accent-500"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-brand-900">
                Start Date *
              </label>
              <input
                required
                type="date"
                value={form.startDate}
                onChange={(event) => handleChange('startDate', event.target.value)}
                className="w-full rounded-md border border-border px-3 py-2.5 text-sm outline-none focus:border-accent-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-brand-900">
                Expected End Date *
              </label>
              <input
                required
                type="date"
                min={form.startDate || undefined}
                value={form.endDate}
                onChange={(event) => handleChange('endDate', event.target.value)}
                className="w-full rounded-md border border-border px-3 py-2.5 text-sm outline-none focus:border-accent-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-brand-900">
              Estimated Budget (ETB)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.budget}
              onChange={(event) => handleChange('budget', event.target.value)}
              placeholder="e.g. 5000000"
              className="w-full rounded-md border border-border px-3 py-2.5 text-sm outline-none focus:border-accent-500"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-brand-900 hover:bg-background"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-md bg-brand-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-800"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
