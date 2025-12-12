import { WriterProfile, Generator, ProfileListItem, GeneratorListItem } from './types';

const API_BASE = '/api';

// Profile API
export async function getProfiles(): Promise<ProfileListItem[]> {
  const res = await fetch(`${API_BASE}/profiles`);
  if (!res.ok) throw new Error('Failed to fetch profiles');
  return res.json();
}

export async function getProfile(name: string): Promise<{ name: string; data: WriterProfile; raw: string }> {
  const res = await fetch(`${API_BASE}/profiles/${name}`);
  if (!res.ok) throw new Error('Failed to fetch profile');
  return res.json();
}

export async function createProfile(name: string, data: WriterProfile): Promise<{ name: string; message: string }> {
  const res = await fetch(`${API_BASE}/profiles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, data }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to create profile');
  }
  return res.json();
}

export async function updateProfile(name: string, data: WriterProfile): Promise<{ name: string; message: string }> {
  const res = await fetch(`${API_BASE}/profiles/${name}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to update profile');
  }
  return res.json();
}

export async function deleteProfile(name: string): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE}/profiles/${name}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete profile');
  return res.json();
}

// Generator API
export async function getGenerators(): Promise<GeneratorListItem[]> {
  const res = await fetch(`${API_BASE}/generators`);
  if (!res.ok) throw new Error('Failed to fetch generators');
  return res.json();
}

export async function getGenerator(name: string): Promise<{ name: string; data: Generator; raw: string }> {
  const res = await fetch(`${API_BASE}/generators/${name}`);
  if (!res.ok) throw new Error('Failed to fetch generator');
  return res.json();
}

export async function createGenerator(name: string, data: Generator): Promise<{ name: string; message: string }> {
  const res = await fetch(`${API_BASE}/generators`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, data }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to create generator');
  }
  return res.json();
}

export async function updateGenerator(name: string, data: Generator): Promise<{ name: string; message: string }> {
  const res = await fetch(`${API_BASE}/generators/${name}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to update generator');
  }
  return res.json();
}

export async function deleteGenerator(name: string): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE}/generators/${name}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete generator');
  return res.json();
}

// Output API
export interface OutputFile {
  name: string;
  content: string;
}

export interface OutputSummary {
  generatorName: string;
  primaryKeyword: string;
  generatedAt: string;
  outputLocation: string;
  files: { name: string; description: string }[];
  stats: {
    wordCount: number;
    faqsGenerated: number;
    infographicPrompts: number;
    internalLinksSuggested: number;
    readingTime: string;
  };
  keyTopics: string[];
}

export interface OutputResponse {
  exists: boolean;
  generatorName?: string;
  summary?: OutputSummary;
  files?: OutputFile[];
  message?: string;
}

export async function getOutput(name: string): Promise<OutputResponse> {
  const res = await fetch(`${API_BASE}/outputs/${name}`);
  if (!res.ok) throw new Error('Failed to fetch output');
  return res.json();
}
