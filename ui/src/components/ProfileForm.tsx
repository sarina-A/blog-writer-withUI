'use client';

import { useState } from 'react';
import { WriterProfile, defaultProfile } from '@/lib/types';
import YamlPreview from './YamlPreview';
import Button from './Button';

interface ProfileFormProps {
  initialData?: WriterProfile;
  onSubmit: (name: string, data: WriterProfile) => Promise<void>;
  isEdit?: boolean;
  profileName?: string;
}

export default function ProfileForm({ initialData, onSubmit, isEdit = false, profileName = '' }: ProfileFormProps) {
  const [name, setName] = useState(profileName);
  const [data, setData] = useState<WriterProfile>(initialData || defaultProfile);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const updateField = <K extends keyof WriterProfile>(
    section: K,
    field: keyof WriterProfile[K],
    value: unknown
  ) => {
    setData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const updateNestedField = (
    section: 'writing_style',
    subsection: 'articles' | 'faqs',
    field: string,
    value: unknown
  ) => {
    setData((prev) => ({
      ...prev,
      writing_style: {
        ...prev.writing_style,
        [subsection]: {
          ...prev.writing_style[subsection],
          [field]: value,
        },
      },
    }));
  };

  const handleArrayChange = (
    section: keyof WriterProfile,
    field: string,
    index: number,
    value: string
  ) => {
    setData((prev) => {
      const sectionData = prev[section] as Record<string, unknown>;
      const arr = [...(sectionData[field] as string[])];
      arr[index] = value;
      return {
        ...prev,
        [section]: {
          ...sectionData,
          [field]: arr,
        },
      };
    });
  };

  const addArrayItem = (section: keyof WriterProfile, field: string) => {
    setData((prev) => {
      const sectionData = prev[section] as Record<string, unknown>;
      const arr = [...(sectionData[field] as string[]), ''];
      return {
        ...prev,
        [section]: {
          ...sectionData,
          [field]: arr,
        },
      };
    });
  };

  const removeArrayItem = (section: keyof WriterProfile, field: string, index: number) => {
    setData((prev) => {
      const sectionData = prev[section] as Record<string, unknown>;
      const arr = (sectionData[field] as string[]).filter((_, i) => i !== index);
      return {
        ...prev,
        [section]: {
          ...sectionData,
          [field]: arr.length ? arr : [''],
        },
      };
    });
  };

  const handleNestedArrayChange = (
    subsection: 'articles' | 'faqs',
    index: number,
    value: string
  ) => {
    setData((prev) => {
      const arr = [...prev.writing_style[subsection].guidelines];
      arr[index] = value;
      return {
        ...prev,
        writing_style: {
          ...prev.writing_style,
          [subsection]: {
            ...prev.writing_style[subsection],
            guidelines: arr,
          },
        },
      };
    });
  };

  const addNestedArrayItem = (subsection: 'articles' | 'faqs') => {
    setData((prev) => ({
      ...prev,
      writing_style: {
        ...prev.writing_style,
        [subsection]: {
          ...prev.writing_style[subsection],
          guidelines: [...prev.writing_style[subsection].guidelines, ''],
        },
      },
    }));
  };

  const removeNestedArrayItem = (subsection: 'articles' | 'faqs', index: number) => {
    setData((prev) => {
      const arr = prev.writing_style[subsection].guidelines.filter((_, i) => i !== index);
      return {
        ...prev,
        writing_style: {
          ...prev.writing_style,
          [subsection]: {
            ...prev.writing_style[subsection],
            guidelines: arr.length ? arr : [''],
          },
        },
      };
    });
  };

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
          {/* Profile Name */}
          {!isEdit && (
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Profile Name</h2>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="my-company-profile"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <p className="text-sm text-gray-500 mt-1">Used as the filename (e.g., my-company-profile.yaml)</p>
            </div>
          )}

          {/* Company Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Company Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={data.company.name}
                  onChange={(e) => updateField('company', 'name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                <input
                  type="url"
                  value={data.company.website}
                  onChange={(e) => updateField('company', 'website', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Blogs Repository URL</label>
                <input
                  type="url"
                  value={data.company.blogs_repo_url}
                  onChange={(e) => updateField('company', 'blogs_repo_url', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={data.company.description}
                  onChange={(e) => updateField('company', 'description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Target Audience Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Target Audience</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ideal Customer Profile (ICP)</label>
                <textarea
                  value={data.target_audience.icp}
                  onChange={(e) => updateField('target_audience', 'icp', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pain Points</label>
                {data.target_audience.pain_points.map((item, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleArrayChange('target_audience', 'pain_points', index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('target_audience', 'pain_points', index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('target_audience', 'pain_points')}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  + Add pain point
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Goals</label>
                {data.target_audience.goals.map((item, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleArrayChange('target_audience', 'goals', index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('target_audience', 'goals', index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('target_audience', 'goals')}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  + Add goal
                </button>
              </div>
            </div>
          </div>

          {/* Writing Style - Articles */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Writing Style - Articles</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
                <input
                  type="text"
                  value={data.writing_style.articles.tone}
                  onChange={(e) => updateNestedField('writing_style', 'articles', 'tone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Word Limit</label>
                <input
                  type="number"
                  value={data.writing_style.articles.word_limit}
                  onChange={(e) => updateNestedField('writing_style', 'articles', 'word_limit', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Guidelines</label>
                {data.writing_style.articles.guidelines.map((item, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleNestedArrayChange('articles', index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeNestedArrayItem('articles', index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addNestedArrayItem('articles')}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  + Add guideline
                </button>
              </div>
            </div>
          </div>

          {/* Writing Style - FAQs */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Writing Style - FAQs</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
                <input
                  type="text"
                  value={data.writing_style.faqs.tone}
                  onChange={(e) => updateNestedField('writing_style', 'faqs', 'tone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Word Limit (per answer)</label>
                <input
                  type="number"
                  value={data.writing_style.faqs.word_limit}
                  onChange={(e) => updateNestedField('writing_style', 'faqs', 'word_limit', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Guidelines</label>
                {data.writing_style.faqs.guidelines.map((item, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleNestedArrayChange('faqs', index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeNestedArrayItem('faqs', index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addNestedArrayItem('faqs')}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  + Add guideline
                </button>
              </div>
            </div>
          </div>

          {/* SEO Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">SEO Settings</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search Engine</label>
              <select
                value={data.seo.search_engine}
                onChange={(e) => updateField('seo', 'search_engine', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="Google">Google</option>
                <option value="Bing">Bing</option>
              </select>
            </div>
          </div>

          {/* Infographics Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Infographics</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Count</label>
                <input
                  type="number"
                  value={data.infographics.count}
                  onChange={(e) => updateField('infographics', 'count', parseInt(e.target.value))}
                  min={0}
                  max={10}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Style</label>
                <input
                  type="text"
                  value={data.infographics.style}
                  onChange={(e) => updateField('infographics', 'style', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instructions</label>
                <textarea
                  value={data.infographics.instructions}
                  onChange={(e) => updateField('infographics', 'instructions', e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="submit" disabled={loading}>
              {loading ? 'Saving...' : isEdit ? 'Update Profile' : 'Create Profile'}
            </Button>
            <Button href="/profiles" variant="secondary">
              Cancel
            </Button>
          </div>
        </div>

        {/* YAML Preview */}
        <div className="lg:sticky lg:top-4 lg:self-start">
          <YamlPreview data={data} title="Profile YAML Preview" />
        </div>
      </div>
    </form>
  );
}
