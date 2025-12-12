'use client';

import { useRouter } from 'next/navigation';
import ProfileForm from '@/components/ProfileForm';
import { createProfile } from '@/lib/api';
import { WriterProfile } from '@/lib/types';

export default function NewProfilePage() {
  const router = useRouter();

  const handleSubmit = async (name: string, data: WriterProfile) => {
    await createProfile(name, data);
    router.push('/profiles');
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Create Writer Profile</h1>
        <p className="text-gray-500 mt-1">Define your company&apos;s writing style and preferences</p>
      </div>

      <ProfileForm onSubmit={handleSubmit} />
    </div>
  );
}
