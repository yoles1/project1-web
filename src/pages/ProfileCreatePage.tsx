import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { createProfile } from '../api/client';
import { ProfileForm } from '../components/profile/ProfileForm';
import type { ProfileFormValues } from '../components/profile/ProfileForm';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export function ProfileCreatePage() {
  const navigate = useNavigate();
  const { setUserId } = useCurrentUser();

  const mutation = useMutation({
    mutationFn: (values: ProfileFormValues) =>
      createProfile({
        displayName: values.displayName,
        age: values.age,
        gender: values.gender,
        region: values.region,
        city: values.city,
        lat: values.lat,
        lng: values.lng,
        interests: values.interests,
        activityLevel: values.activityLevel,
        bio: values.bio || undefined,
        lookingFor: values.lookingFor || undefined,
      }),
    onSuccess: (profile) => {
      setUserId(profile.userId);
      navigate('/matches');
    },
  });

  return (
    <div className="page-container">
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <h1 className="page-title">Create Your Profile</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
          Tell us about yourself so we can find the best connections for you.
          The more you share, the better our AI can match you.
        </p>

        {mutation.isError && (
          <div style={{ marginBottom: '1.5rem' }}>
            <ErrorMessage message="Something went wrong creating your profile. Please try again." />
          </div>
        )}

        <ProfileForm
          onSubmit={(values) => mutation.mutate(values)}
          isLoading={mutation.isPending}
          submitLabel="Create Profile & Find Matches →"
        />
      </div>
    </div>
  );
}
