'use client';

import yaml from 'js-yaml';

interface YamlPreviewProps {
  data: unknown;
  title?: string;
}

export default function YamlPreview({ data, title = 'YAML Preview' }: YamlPreviewProps) {
  const yamlString = yaml.dump(data, { lineWidth: -1, quotingType: '"' });

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
      <div className="px-4 py-2 bg-gray-800 border-b border-gray-700">
        <h3 className="text-sm font-medium text-gray-300">{title}</h3>
      </div>
      <pre className="p-4 text-sm text-gray-300 overflow-auto max-h-96">
        <code>{yamlString}</code>
      </pre>
    </div>
  );
}
