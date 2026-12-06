
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Check,
  Edit2,
  User,
  X,
  Eye,
  EyeOff,
  LockKeyhole,
} from 'lucide-react';

import DashboardLayout from '../../layouts/DashboardLayout/DashboardLayout';
import { changePassword } from '../../services/auth.service';
import { updateMyProfile } from '../../services/user.service';
import { useAuthStore } from '../../stores/auth.store';

export default function Profile() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  // Profile form state
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [preferredLanguage, setPreferredLanguage] =
    useState<'en' | 'am'>(
      user?.preferredLanguage === 'am' ? 'am' : 'en',
    );

  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Password form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Edit profile
  const handleEdit = () => {
    if (!user) return;

    setName(user.name ?? '');
    setPreferredLanguage(
      user.preferredLanguage === 'am' ? 'am' : 'en',
    );

    setSuccessMessage('');
    setErrorMessage('');
    setIsEditing(true);
  };

  // Cancel profile editing
  const handleCancel = () => {
    setName(user?.name ?? '');
    setPreferredLanguage(
      user?.preferredLanguage === 'am' ? 'am' : 'en',
    );

    setIsEditing(false);
    setErrorMessage('');
  };

  // Save profile changes
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSuccessMessage('');
    setErrorMessage('');

    const trimmedName = name.trim();

    if (!trimmedName) {
      setErrorMessage('Name cannot be empty.');
      return;
    }

    if (trimmedName.length > 120) {
      setErrorMessage('Name cannot exceed 120 characters.');
      return;
    }

    try {
      setSaving(true);

      const updatedUser = await updateMyProfile({
        name: trimmedName,
        preferredLanguage,
      });

      setUser(updatedUser);
      setName(updatedUser.name ?? '');
      setPreferredLanguage(
        updatedUser.preferredLanguage === 'am' ? 'am' : 'en',
      );

      setIsEditing(false);
      setSuccessMessage('Your profile has been updated successfully.');
    } catch (error) {
      console.error('Profile update failed:', error);

      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message;

        setErrorMessage(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'Unable to update your profile. Please try again.',
        );
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
    } finally {
      setSaving(false);
    }
  };

  // Change password
  const handleChangePassword = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setPasswordError('');

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Please complete all password fields.');
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError(
        'Your new password must contain at least 8 characters.',
      );
      return;
    }

    if (newPassword.length > 128) {
      setPasswordError(
        'Your new password cannot exceed 128 characters.',
      );
      return;
    }

    if (newPassword === currentPassword) {
      setPasswordError(
        'Your new password must be different from your current password.',
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError(
        'The new password and confirmation do not match.',
      );
      return;
    }

    try {
      setChangingPassword(true);

      await changePassword({
        currentPassword,
        newPassword,
      });

      // Clear local authentication state.
      logout();

      // Redirect to Login with a success message.
      navigate('/login', {
        replace: true,
        state: {
          message:
            'Your password has been changed successfully. Please sign in with your new password.',
        },
      });
    } catch (error) {
      console.error('Password change failed:', error);

      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message;

        setPasswordError(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'Unable to change your password. Please try again.',
        );
      } else {
        setPasswordError('Something went wrong. Please try again.');
      }
    } finally {
      setChangingPassword(false);
    }
  };

  // Profile initials
  const initials = (user?.name || user?.email || 'U')
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  // Account creation date
  const formattedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Unavailable';

  return (
    <DashboardLayout title="My Profile">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Page heading */}
        <div>
          <h2 className="text-xl font-bold text-brand-900">
            My Profile
          </h2>
          <p className="mt-1 text-sm text-muted">
            Manage your personal information and account preferences.
          </p>
        </div>

        {!user ? (
          <div className="rounded-lg border border-border bg-white p-8 text-center text-sm text-muted">
            Loading your profile...
          </div>
        ) : (
          <>
            {/* Profile header */}
            <section className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand-900 text-2xl font-bold text-white">
                  {initials || 'U'}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-xl font-bold text-brand-900">
                    {user.name || 'AQIM User'}
                  </h3>

                  <p className="mt-1 truncate text-sm text-muted">
                    {user.email}
                  </p>

                  <div className="mt-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        user.status === 'ACTIVE'
                          ? 'bg-green-50 text-green-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {user.status}
                    </span>
                  </div>
                </div>

                {!isEditing && (
                  <button
                    type="button"
                    onClick={handleEdit}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-800"
                  >
                    <Edit2 size={16} />
                    Edit Profile
                  </button>
                )}
              </div>
            </section>

            {/* Profile feedback */}
            {successMessage && (
              <div
                role="status"
                className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
              >
                {successMessage}
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {errorMessage}
              </div>
            )}

            {/* Personal information */}
            <section className="rounded-xl border border-border bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-border px-6 py-5">
                <div className="rounded-lg bg-background p-2 text-brand-900">
                  <User size={19} />
                </div>

                <div>
                  <h3 className="font-semibold text-brand-900">
                    Personal Information
                  </h3>
                  <p className="text-xs text-muted">
                    Your account information and preferences
                  </p>
                </div>
              </div>

              {isEditing ? (
                <form onSubmit={handleSubmit} className="space-y-5 p-6">
                  <div>
                    <label
                      htmlFor="profile-name"
                      className="mb-2 block text-sm font-medium text-brand-900"
                    >
                      Full Name
                    </label>

                    <input
                      id="profile-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      maxLength={120}
                      required
                      className="w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
                      placeholder="Enter your full name"
                    />

                    <p className="mt-1 text-xs text-muted">
                      Maximum 120 characters.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="profile-language"
                      className="mb-2 block text-sm font-medium text-brand-900"
                    >
                      Preferred Language
                    </label>

                    <select
                      id="profile-language"
                      value={preferredLanguage}
                      onChange={(event) =>
                        setPreferredLanguage(
                          event.target.value as 'en' | 'am',
                        )
                      }
                      className="w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
                    >
                      <option value="en">English</option>
                      <option value="am">Amharic</option>
                    </select>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-border pt-5">
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-md bg-brand-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Check size={16} />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>

                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-brand-900 transition hover:bg-background disabled:opacity-60"
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid gap-6 p-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted">
                      Full Name
                    </p>
                    <p className="mt-2 text-sm font-semibold text-brand-900">
                      {user.name || 'Not provided'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted">
                      Email Address
                    </p>
                    <p className="mt-2 break-all text-sm font-semibold text-brand-900">
                      {user.email}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Email cannot currently be changed.
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted">
                      Preferred Language
                    </p>
                    <p className="mt-2 text-sm font-semibold text-brand-900">
                      {user.preferredLanguage === 'am'
                        ? 'Amharic'
                        : 'English'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted">
                      Account Status
                    </p>
                    <p className="mt-2 text-sm font-semibold text-brand-900">
                      {user.status}
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* Security and password */}
            <section className="rounded-xl border border-border bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-border px-6 py-5">
                <div className="rounded-lg bg-background p-2 text-brand-900">
                  <LockKeyhole size={19} />
                </div>

                <div>
                  <h3 className="font-semibold text-brand-900">
                    Security & Password
                  </h3>
                  <p className="text-xs text-muted">
                    Keep your account secure by updating your password.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleChangePassword}
                className="space-y-5 p-6"
              >
                {/* Current password */}
                <div>
                  <label
                    htmlFor="current-password"
                    className="mb-2 block text-sm font-medium text-brand-900"
                  >
                    Current Password
                  </label>

                  <div className="relative">
                    <input
                      id="current-password"
                      type={showCurrentPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={currentPassword}
                      onChange={(event) =>
                        setCurrentPassword(event.target.value)
                      }
                      maxLength={128}
                      required
                      placeholder="Enter your current password"
                      className="w-full rounded-md border border-border bg-white px-3 py-2.5 pr-11 text-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowCurrentPassword((current) => !current)
                      }
                      aria-label={
                        showCurrentPassword
                          ? 'Hide current password'
                          : 'Show current password'
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-brand-900"
                    >
                      {showCurrentPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* New password */}
                <div>
                  <label
                    htmlFor="new-password"
                    className="mb-2 block text-sm font-medium text-brand-900"
                  >
                    New Password
                  </label>

                  <div className="relative">
                    <input
                      id="new-password"
                      type={showNewPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(event) => setNewPassword(event.target.value)}
                      minLength={8}
                      maxLength={128}
                      required
                      placeholder="Enter your new password"
                      className="w-full rounded-md border border-border bg-white px-3 py-2.5 pr-11 text-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowNewPassword((current) => !current)
                      }
                      aria-label={
                        showNewPassword
                          ? 'Hide new password'
                          : 'Show new password'
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-brand-900"
                    >
                      {showNewPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <p className="mt-1 text-xs text-muted">
                    Use at least 8 characters. Maximum 128 characters.
                  </p>
                </div>

                {/* Confirm password */}
                <div>
                  <label
                    htmlFor="confirm-password"
                    className="mb-2 block text-sm font-medium text-brand-900"
                  >
                    Confirm New Password
                  </label>

                  <div className="relative">
                    <input
                      id="confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      maxLength={128}
                      required
                      placeholder="Enter your new password again"
                      className="w-full rounded-md border border-border bg-white px-3 py-2.5 pr-11 text-sm outline-none transition focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((current) => !current)
                      }
                      aria-label={
                        showConfirmPassword
                          ? 'Hide confirmation password'
                          : 'Show confirmation password'
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-brand-900"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Password error */}
                {passwordError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {passwordError}
                  </div>
                )}

                <div className="border-t border-border pt-5">
                  <button
                    type="submit"
                    disabled={changingPassword}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <LockKeyhole size={16} />
                    {changingPassword
                      ? 'Changing Password...'
                      : 'Change Password'}
                  </button>
                </div>
              </form>
            </section>

            {/* Account details */}
            <section className="rounded-xl border border-border bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-brand-900">
                Account Details
              </h3>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">
                    User ID
                  </p>
                  <p className="mt-2 break-all font-mono text-xs text-brand-900">
                    {user.id}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">
                    Member Since
                  </p>
                  <p className="mt-2 text-sm font-semibold text-brand-900">
                    {formattedDate}
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
