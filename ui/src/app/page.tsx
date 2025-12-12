'use client';

import { useEffect, useState } from 'react';
import { ProfileListItem, GeneratorListItem } from '@/lib/types';
import { getProfiles, getGenerators } from '@/lib/api';
import { StatCard } from '@/components/Card';
import Button from '@/components/Button';

export default function Dashboard() {
  const [profiles, setProfiles] = useState<ProfileListItem[]>([]);
  const [generators, setGenerators] = useState<GeneratorListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [profilesData, generatorsData] = await Promise.all([
          getProfiles(),
          getGenerators(),
        ]);
        setProfiles(profilesData);
        setGenerators(generatorsData);
      } catch (err) {
        console.error('Failed to load data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Manage your blog writing configurations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <StatCard
          title="Writer Profiles"
          value={profiles.length}
          icon="👤"
          href="/profiles"
        />
        <StatCard
          title="Generators"
          value={generators.length}
          icon="⚙️"
          href="/generators"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Button href="/profiles/new">+ New Writer Profile</Button>
          <Button href="/generators/new" variant="secondary">+ New Generator</Button>
        </div>
      </div>

      {/* Recent Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Profiles */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Profiles</h2>
          {profiles.length === 0 ? (
            <p className="text-gray-500 text-sm">No profiles yet</p>
          ) : (
            <ul className="space-y-3">
              {profiles.slice(0, 5).map((profile) => (
                <li key={profile.name}>
                  <a
                    href={`/profiles/${profile.name}`}
                    className="flex justify-between items-center hover:bg-gray-50 -mx-2 px-2 py-2 rounded"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{profile.company}</div>
                      <div className="text-sm text-gray-500">{profile.name}</div>
                    </div>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">{profile.searchEngine}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Generators */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Generators</h2>
          {generators.length === 0 ? (
            <p className="text-gray-500 text-sm">No generators yet</p>
          ) : (
            <ul className="space-y-3">
              {generators.slice(0, 5).map((generator) => (
                <li key={generator.name}>
                  <a
                    href={`/generators/${generator.name}`}
                    className="flex justify-between items-center hover:bg-gray-50 -mx-2 px-2 py-2 rounded"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{generator.name}</div>
                      <div className="text-sm text-gray-500">{generator.primaryKeyword}</div>
                    </div>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">{generator.runMode}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Usage Instructions */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-blue-800 mb-3">How to Use</h2>
        <ol className="list-decimal list-inside space-y-2 text-blue-700">
          <li>Create a <strong>Writer Profile</strong> with your company details and writing style</li>
          <li>Create a <strong>Generator</strong> linking the profile to a primary keyword</li>
          <li>In Claude Code, run: <code className="bg-blue-100 px-2 py-1 rounded">/write-blog your-generator-name</code></li>
        </ol>
      </div>
    </div>
  );
}
