'use client';

import { useEffect, useState } from 'react';
import { GeneratorListItem } from '@/lib/types';
import { getGenerators, deleteGenerator } from '@/lib/api';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default function GeneratorsPage() {
  const [generators, setGenerators] = useState<GeneratorListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadGenerators = async () => {
    try {
      const data = await getGenerators();
      setGenerators(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load generators');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGenerators();
  }, []);

  const handleDelete = async (name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      await deleteGenerator(name);
      setGenerators(generators.filter((g) => g.name !== name));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete generator');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading generators...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Generators</h1>
          <p className="text-gray-500 mt-1">Manage your blog generation configurations</p>
        </div>
        <Button href="/generators/new">+ New Generator</Button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-6">{error}</div>
      )}

      {generators.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <p className="text-gray-500 mb-4">No generators yet</p>
          <Button href="/generators/new">Create your first generator</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {generators.map((generator) => (
            <Card
              key={generator.name}
              title={generator.name}
              subtitle={`Keyword: ${generator.primaryKeyword}`}
              description={`Profile: ${generator.writerProfile} | Mode: ${generator.runMode}`}
              actions={
                <>
                  <Button href={`/generators/${generator.name}/output`} variant="primary" size="sm">
                    View Output
                  </Button>
                  <Button href={`/generators/${generator.name}`} variant="secondary" size="sm">
                    Edit
                  </Button>
                  <Button onClick={() => handleDelete(generator.name)} variant="danger" size="sm">
                    Delete
                  </Button>
                </>
              }
            >
              <div className="mt-3 pt-3 border-t border-gray-100">
                <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                  /write-blog {generator.name}
                </code>
                <p className="text-xs text-amber-600 mt-2">
                  ⚠️ If you run this generator again, the output will be overwritten
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
