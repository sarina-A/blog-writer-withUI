'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import GeneratorForm from '@/components/GeneratorForm';
import { getGenerator, updateGenerator } from '@/lib/api';
import { Generator } from '@/lib/types';

export default function EditGeneratorPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();
  const [generator, setGenerator] = useState<Generator | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadGenerator = async () => {
      try {
        const data = await getGenerator(id);
        setGenerator(data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load generator');
      } finally {
        setLoading(false);
      }
    };

    loadGenerator();
  }, [id]);

  const handleSubmit = async (name: string, data: Generator) => {
    await updateGenerator(name, data);
    router.push('/generators');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading generator...</div>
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
        <h1 className="text-2xl font-bold text-gray-900">Edit Generator: {id}</h1>
        <p className="text-gray-500 mt-1">Update your generator configuration</p>
      </div>

      {generator && (
        <GeneratorForm
          initialData={generator}
          onSubmit={handleSubmit}
          isEdit={true}
          generatorName={id}
        />
      )}
    </div>
  );
}
