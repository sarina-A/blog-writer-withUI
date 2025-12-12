'use client';

import { useState, useEffect } from 'react';
import { Generator, defaultGenerator, ProfileListItem } from '@/lib/types';
import { getProfiles } from '@/lib/api';
import YamlPreview from './YamlPreview';
import Button from './Button';

interface GeneratorFormProps {
  initialData?: Generator;
  onSubmit: (name: string, data: Generator) => Promise<void>;
  isEdit?: boolean;
  generatorName?: string;
}

export default function GeneratorForm({ initialData, onSubmit, isEdit = false, generatorName = '' }: GeneratorFormProps) {
  const [name, setName] = useState(generatorName);
  const [data, setData] = useState<Generator>(initialData || defaultGenerator);
  const [profiles, setProfiles] = useState<ProfileListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfiles = async () => {
      try {
        const data = await getProfiles();
        setProfiles(data);
      } catch (err) {
        console.error('Failed to load profiles:', err);
      }
    };
    loadProfiles();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await onSubmit(name, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg">{error}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Generator Name */}
          {!isEdit && (
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Generator Name</h2>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="my-blog-generator"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <p className="text-sm text-gray-500 mt-1">Used as the filename and for /write-blog command</p>
            </div>
          )}

          {/* Writer Profile Selection */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Writer Profile</h2>
            <select
              value={data.writer_profile}
              onChange={(e) => setData({ ...data, writer_profile: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select a profile...</option>
              {profiles.map((profile) => (
                <option key={profile.name} value={profile.name}>
                  {profile.company} ({profile.name})
                </option>
              ))}
            </select>
            {profiles.length === 0 && (
              <p className="text-sm text-amber-600 mt-2">
                No profiles found. <a href="/profiles/new" className="underline">Create one first</a>.
              </p>
            )}
          </div>

          {/* Primary Keyword */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Primary Keyword</h2>
            <input
              type="text"
              value={data.primary_keyword}
              onChange={(e) => setData({ ...data, primary_keyword: e.target.value })}
              placeholder="e.g., best project management tools"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
            <p className="text-sm text-gray-500 mt-1">The main keyword to optimize the blog for</p>
          </div>

          {/* Run Mode */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Run Mode</h2>
            <div className="space-y-3">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="run_mode"
                  value="automatic"
                  checked={data.run_mode === 'automatic'}
                  onChange={(e) => setData({ ...data, run_mode: e.target.value as 'automatic' | 'interactive' })}
                  className="mt-1"
                />
                <div>
                  <div className="font-medium">Automatic</div>
                  <div className="text-sm text-gray-500">Run all agents sequentially without pauses</div>
                </div>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="run_mode"
                  value="interactive"
                  checked={data.run_mode === 'interactive'}
                  onChange={(e) => setData({ ...data, run_mode: e.target.value as 'automatic' | 'interactive' })}
                  className="mt-1"
                />
                <div>
                  <div className="font-medium">Interactive</div>
                  <div className="text-sm text-gray-500">Pause after each agent for review/approval</div>
                </div>
              </label>
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : isEdit ? 'Update Generator' : 'Create Generator'}
            </Button>
            <Button href="/generators" variant="secondary">
              Cancel
            </Button>
          </div>
        </div>

        {/* YAML Preview */}
        <div className="lg:sticky lg:top-4 lg:self-start">
          <YamlPreview data={data} title="Generator YAML Preview" />

          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-medium text-blue-800 mb-2">Usage</h3>
            <p className="text-sm text-blue-700">
              Run this generator in Claude Code with:
            </p>
            <code className="block mt-2 bg-blue-100 px-3 py-2 rounded text-sm text-blue-900">
              /write-blog {name || 'generator-name'}
            </code>
          </div>
        </div>
      </div>
    </form>
  );
}
