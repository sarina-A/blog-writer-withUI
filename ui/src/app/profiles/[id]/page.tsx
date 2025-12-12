'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProfileForm from '@/components/ProfileForm';
import { getProfile, updateProfile } from '@/lib/api';
import { WriterProfile } from '@/lib/types';

export default function EditProfilePage({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();
  const [profile, setProfile] = useState<WriterProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile(id);
        setProfile(data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [id]);

  const handleSubmit = async (name: string, data: WriterProfile) => {
    await updateProfile(name, data);
    router.push('/profiles');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg">{error}</div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Edit Profile: {id}</h1>
        <p className="text-gray-500 mt-1">Update your writing profile settings</p>
      </div>

      {profile && (
        <ProfileForm
          initialData={profile}
          onSubmit={handleSubmit}
          isEdit={true}
          profileName={id}
        />
      )}
    </div>
  );
}
