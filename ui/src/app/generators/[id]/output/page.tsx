'use client';

import { useEffect, useState } from 'react';
import { getOutput, OutputResponse } from '@/lib/api';
import Button from '@/components/Button';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function ViewOutputPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const [output, setOutput] = useState<OutputResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  useEffect(() => {
    const loadOutput = async () => {
      try {
        const data = await getOutput(id);
        setOutput(data);
        if (data.files && data.files.length > 0) {
          // Default to final blog or first file
          const finalBlog = data.files.find(f => f.name.includes('final'));
          setSelectedFile(finalBlog?.name || data.files[0].name);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load output');
      } finally {
        setLoading(false);
      }
    };

    loadOutput();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading output...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg">{error}</div>
    );
  }

  if (!output?.exists) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📄</div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">No Output Found</h2>
        <p className="text-gray-500 mb-6">
          Run the blog generator first to create output files.
        </p>
        <code className="bg-gray-100 px-3 py-2 rounded text-sm text-gray-600">
          /write-blog {id}
        </code>
        <div className="mt-6">
          <Button href="/generators" variant="secondary">
            Back to Generators
          </Button>
        </div>
      </div>
    );
  }

  const selectedContent = output.files?.find(f => f.name === selectedFile)?.content || '';

  return (
    <div className="max-w-full overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-gray-900 truncate">Output: {id}</h1>
          <p className="text-gray-500 mt-1 truncate">
            Generated blog content for &quot;{output.summary?.primaryKeyword || id}&quot;
          </p>
        </div>
        <Button href="/generators" variant="secondary">
          Back to Generators
        </Button>
      </div>

      {/* Summary Card */}
      {output.summary && (
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 mb-6 overflow-hidden">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Generation Summary</h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="bg-blue-50 rounded-lg p-3 sm:p-4 text-center min-w-0">
              <div className="text-xl sm:text-2xl font-bold text-blue-600">{output.summary.stats.wordCount}</div>
              <div className="text-xs sm:text-sm text-gray-600">Words</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3 sm:p-4 text-center min-w-0">
              <div className="text-xl sm:text-2xl font-bold text-green-600">{output.summary.stats.faqsGenerated}</div>
              <div className="text-xs sm:text-sm text-gray-600">FAQs</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 sm:p-4 text-center min-w-0">
              <div className="text-xl sm:text-2xl font-bold text-purple-600">{output.summary.stats.infographicPrompts}</div>
              <div className="text-xs sm:text-sm text-gray-600">Infographics</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3 sm:p-4 text-center min-w-0">
              <div className="text-xl sm:text-2xl font-bold text-orange-600">{output.summary.stats.internalLinksSuggested}</div>
              <div className="text-xs sm:text-sm text-gray-600">Internal Links</div>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Key Topics Covered:</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {output.summary.keyTopics.map((topic, i) => (
                <li key={i} className="break-words">{topic}</li>
              ))}
            </ul>
          </div>

          <div className="text-xs text-gray-400">
            Generated on {output.summary.generatedAt} | Reading time: {output.summary.stats.readingTime}
          </div>
        </div>
      )}

      {/* Files Section */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
          <h2 className="text-lg font-semibold text-gray-900">Generated Files</h2>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* File Tabs */}
          <div className="w-full md:w-56 lg:w-64 flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-200 bg-gray-50">
            <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible">
              {output.files?.map((file) => {
                const fileInfo = output.summary?.files.find(f => f.name === file.name);
                return (
                  <button
                    key={file.name}
                    onClick={() => setSelectedFile(file.name)}
                    className={`flex-shrink-0 md:flex-shrink text-left px-4 py-3 border-b md:border-b border-gray-100 hover:bg-gray-100 transition-colors ${
                      selectedFile === file.name ? 'bg-white border-l-0 md:border-l-4 border-b-2 md:border-b border-blue-500 md:border-l-blue-500' : ''
                    }`}
                  >
                    <div className="font-medium text-sm text-gray-900 whitespace-nowrap md:whitespace-normal">{file.name}</div>
                    {fileInfo && (
                      <div className="text-xs text-gray-500 mt-0.5 hidden md:block">{fileInfo.description}</div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Preview */}
          <div className="flex-1 min-w-0 p-4 sm:p-6 overflow-auto max-h-[500px] md:max-h-[600px] bg-white">
            <article className="prose prose-slate prose-sm max-w-none break-words
              prose-headings:font-semibold prose-headings:text-gray-900
              prose-h1:text-xl prose-h1:sm:text-2xl prose-h1:border-b prose-h1:border-gray-200 prose-h1:pb-2 prose-h1:mb-4
              prose-h2:text-lg prose-h2:sm:text-xl prose-h2:mt-6 prose-h2:mb-3
              prose-h3:text-base prose-h3:sm:text-lg prose-h3:mt-4 prose-h3:mb-2
              prose-p:text-gray-700 prose-p:leading-relaxed
              prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-a:break-all
              prose-strong:text-gray-900
              prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-code:sm:text-sm prose-code:font-mono prose-code:text-gray-800 prose-code:before:content-none prose-code:after:content-none prose-code:break-all
              prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:overflow-x-auto prose-pre:text-xs prose-pre:sm:text-sm
              prose-ul:my-2 prose-ol:my-2
              prose-li:text-gray-700 prose-li:my-0.5
              prose-table:block prose-table:overflow-x-auto prose-table:w-full
              prose-th:bg-gray-100 prose-th:border prose-th:border-gray-300 prose-th:px-2 prose-th:sm:px-3 prose-th:py-2 prose-th:text-left prose-th:font-semibold prose-th:text-gray-900 prose-th:text-xs prose-th:sm:text-sm prose-th:whitespace-nowrap
              prose-td:border prose-td:border-gray-300 prose-td:px-2 prose-td:sm:px-3 prose-td:py-2 prose-td:text-gray-700 prose-td:text-xs prose-td:sm:text-sm
              prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:italic prose-blockquote:text-gray-700
              prose-hr:border-gray-200 prose-hr:my-6
            ">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{selectedContent}</ReactMarkdown>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
