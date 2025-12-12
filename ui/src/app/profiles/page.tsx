'use client';

import { useEffect, useState } from 'react';
import { ProfileListItem } from '@/lib/types';
import { getProfiles, deleteProfile } from '@/lib/api';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default function ProfilesPage() {
  const [profiles, setProfiles] = useState<ProfileListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProfiles = async () => {
    try {
      const data = await getProfiles();
      setProfiles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profiles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfiles();
  }, []);

  const handleDelete = async (name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      await deleteProfile(name);
      setProfiles(profiles.filter((p) => p.name !== name));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete profile');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading profiles...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Writer Profiles</h1>
          <p className="text-gray-500 mt-1">Manage your company writing profiles</p>
        </div>
        <Button href="/profiles/new">+ New Profile</Button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-6">{error}</div>
      )}

      {profiles.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <p className="text-gray-500 mb-4">No writer profiles yet</p>
          <Button href="/profiles/new">Create your first profile</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {profiles.map((profile) => (
            <Card
              key={profile.name}
              title={profile.company || profile.name}
              subtitle={profile.website}
              description={`SEO: ${profile.searchEngine}`}
              actions={
                <>
                  <Button href={`/profiles/${profile.name}`} variant="secondary" size="sm">
                    Edit
                  </Button>
                  <Button onClick={() => handleDelete(profile.name)} variant="danger" size="sm">
                    Delete
                  </Button>
                </>
              }
            >
              <p className="text-xs text-gray-400 mt-2">File: {profile.fileName}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
