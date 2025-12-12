'use client';

import { useRouter } from 'next/navigation';
import GeneratorForm from '@/components/GeneratorForm';
import { createGenerator } from '@/lib/api';
import { Generator } from '@/lib/types';

export default function NewGeneratorPage() {
  const router = useRouter();

  const handleSubmit = async (name: string, data: Generator) => {
    await createGenerator(name, data);
    router.push('/generators');
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Create Generator</h1>
        <p className="text-gray-500 mt-1">Configure a new blog generation task</p>
      </div>

      <GeneratorForm onSubmit={handleSubmit} />
    </div>
  );
}
