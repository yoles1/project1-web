import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getProfile, updateProfile, deleteProfile } from '../api/client';
import { ProfileForm } from '../components/profile/ProfileForm';
import type { ProfileFormValues } from '../components/profile/ProfileForm';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

const VERIFICATION_COLOR: Record<string, 'gray' | 'orange' | 'green' | 'blue'> = {
  unverified: 'gray',
  pending: 'orange',
  verified: 'green',
  rejected: 'gray',
};

const VERIFICATION_LABEL: Record<string, string> = {
  unverified: '⚪ Not verified',
  pending: '🟡 Verification pending',
  verified: '✅ Verified profile',
  rejected: '❌ Verification rejected',
};

export function ProfileEditPage() {
  const navigate = useNavigate();
  const { userId, clearUserId } = useCurrentUser();

  const { data: profile, isLoading, isError } = useQuery({
    queryKey: ['profile', userId],
    queryFn: () => getProfile(userId!),
    enabled: !!userId,
  });

  const updateMutation = useMutation({
    mutationFn: (values: ProfileFormValues) =>
      updateProfile(userId!, {
        displayName: values.displayName,
        region: values.region,
        city: values.city,
        lat: values.lat,
        lng: values.lng,
        interests: values.interests,
        activityLevel: values.activityLevel,
        bio: values.bio || undefined,
        lookingFor: values.lookingFor || undefined,
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteProfile(userId!),
    onSuccess: () => {
      clearUserId();
      navigate('/');
    },
  });

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      deleteMutation.mutate();
    }
  };

  if (isLoading) return <LoadingSpinner />;

  if (isError || !profile) {
    return (
      <div className="page-container">
        <ErrorMessage message="Could not load your profile. Please try again." />
      </div>
    );
  }

  const initialValues: Partial<ProfileFormValues> = {
    displayName: profile.displayName,
    age: profile.age,
    gender: profile.gender,
    region: profile.region,
    city: profile.city,
    lat: profile.lat,
    lng: profile.lng,
    interests: profile.interests,
    activityLevel: profile.activityLevel,
    bio: profile.bio ?? '',
    lookingFor: profile.lookingFor ?? '',
  };

  return (
    <div className="page-container">
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h1 className="page-title" style={{ marginBottom: 0 }}>Edit Profile</h1>
          <Badge color={VERIFICATION_COLOR[profile.verificationStatus] ?? 'gray'}>
            {VERIFICATION_LABEL[profile.verificationStatus] ?? profile.verificationStatus}
          </Badge>
        </div>

        <div className="info-block" style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          <p>Member since {new Date(profile.createdAt).toLocaleDateString('en-IL', { year: 'numeric', month: 'long' })}</p>
        </div>

        {updateMutation.isSuccess && (
          <div className="success-msg" style={{ marginBottom: '1.5rem' }}>
            ✅ Profile updated successfully!
          </div>
        )}

        {updateMutation.isError && (
          <div style={{ marginBottom: '1.5rem' }}>
            <ErrorMessage message="Failed to update profile. Please try again." />
          </div>
        )}

        <ProfileForm
          initialValues={initialValues}
          onSubmit={(values) => updateMutation.mutate(values)}
          isLoading={updateMutation.isPending}
          submitLabel="Save Changes"
        />

        <hr className="divider" />

        <div
          className="card"
          style={{
            borderColor: 'var(--error)',
            border: '1px solid var(--error)',
            background: '#fff8f8',
          }}
        >
          <h3 style={{ color: 'var(--error)', marginBottom: '0.5rem', fontSize: '1rem' }}>
            Delete Account
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
            This will permanently remove your profile and all your data. This action cannot be undone.
          </p>
          <Button
            variant="secondary"
            onClick={handleDelete}
            loading={deleteMutation.isPending}
            style={{ borderColor: 'var(--error)', color: 'var(--error)' }}
          >
            Delete My Account
          </Button>
          {deleteMutation.isError && (
            <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
              Failed to delete account. Please try again.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
