import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Save, Shield } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { extractErrorMessage, tasksAPI } from '../services/api';
import { formatDate, getInitials } from '../services/dateUtils';

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    jobTitle: user?.jobTitle || '',
    bio: user?.bio || '',
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [taskSummary, setTaskSummary] = useState({ totalTasks: 0, completedTasks: 0 });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        fullName: user.fullName || '',
        email: user.email || '',
        jobTitle: user.jobTitle || '',
        bio: user.bio || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    tasksAPI
      .getStats()
      .then((res) => {
        if (res.stats) {
          setTaskSummary({
            totalTasks: res.stats.totalTasks,
            completedTasks: res.stats.completedTasks,
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }

    if (form.newPassword) {
      if (!form.currentPassword) {
        setError('Please enter your current password to change it.');
        return;
      }
      if (form.newPassword.length < 6) {
        setError('New password must be at least 6 characters.');
        return;
      }
      if (form.newPassword !== form.confirmNewPassword) {
        setError('New passwords do not match.');
        return;
      }
    }

    setSaving(true);
    setError('');
    try {
      await updateProfile({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        jobTitle: form.jobTitle.trim(),
        bio: form.bio.trim(),
        ...(form.newPassword
          ? {
              currentPassword: form.currentPassword,
              newPassword: form.newPassword,
            }
          : {}),
      });
      setForm((prev) => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: '',
      }));
      showToast('Profile settings saved');
    } catch (err) {
      setError(extractErrorMessage(err, 'Unable to update profile'));
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppLayout title="Profile & Settings">
      <div className="profile-grid">
        <aside className="card profile-summary-card">
          <div className="user-avatar lg">{getInitials(user?.fullName)}</div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{user?.fullName}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{user?.email}</p>
            {user?.jobTitle && (
              <span
                className="badge badge-status-progress"
                style={{ marginTop: '8px' }}
              >
                {user.jobTitle}
              </span>
            )}
          </div>

          <div className="profile-meta-list">
            <div className="profile-meta-item">
              <span>Member Since</span>
              <strong>{formatDate(user?.createdAt)}</strong>
            </div>
            <div className="profile-meta-item">
              <span>Total Tasks</span>
              <strong>{taskSummary.totalTasks}</strong>
            </div>
            <div className="profile-meta-item">
              <span>Completed Tasks</span>
              <strong>{taskSummary.completedTasks}</strong>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: '100%', marginTop: '6px' }}
            onClick={handleLogout}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </aside>

        <section className="card profile-form-card">
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '6px' }}>
            Account Details
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '20px' }}>
            Update your personal workspace profile or change your password.
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {error && <div className="alert alert-error">{error}</div>}

            <div className="profile-form-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="profile-fullname">
                  Full Name
                </label>
                <input
                  id="profile-fullname"
                  type="text"
                  className="form-input"
                  value={form.fullName}
                  onChange={handleChange('fullName')}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="profile-email">
                  Email Address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  className="form-input"
                  value={form.email}
                  onChange={handleChange('email')}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-job">
                Role / Job Title
              </label>
              <input
                id="profile-job"
                type="text"
                className="form-input"
                placeholder="e.g. Full-Stack Developer"
                value={form.jobTitle}
                onChange={handleChange('jobTitle')}
                maxLength={80}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-bio">
                Bio
              </label>
              <textarea
                id="profile-bio"
                className="form-textarea"
                placeholder="Share a short note about your focus or role..."
                value={form.bio}
                onChange={handleChange('bio')}
                maxLength={300}
              />
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '18px' }}>
              <h3
                style={{
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  marginBottom: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Shield size={16} color="var(--accent-violet)" />
                <span>Change Password (Optional)</span>
              </h3>

              <div className="profile-form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="profile-cur-pass">
                    Current Password
                  </label>
                  <input
                    id="profile-cur-pass"
                    type="password"
                    className="form-input"
                    placeholder="Enter current password"
                    value={form.currentPassword}
                    onChange={handleChange('currentPassword')}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="profile-new-pass">
                    New Password
                  </label>
                  <input
                    id="profile-new-pass"
                    type="password"
                    className="form-input"
                    placeholder="Min. 6 characters"
                    value={form.newPassword}
                    onChange={handleChange('newPassword')}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginTop: '14px' }}>
                <label className="form-label" htmlFor="profile-confirm-new-pass">
                  Confirm New Password
                </label>
                <input
                  id="profile-confirm-new-pass"
                  type="password"
                  className="form-input"
                  placeholder="Re-enter new password"
                  value={form.confirmNewPassword}
                  onChange={handleChange('confirmNewPassword')}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Save size={16} />
                <span>{saving ? 'Saving Changes...' : 'Save Profile'}</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </AppLayout>
  );
}
