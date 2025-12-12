import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import yaml from 'js-yaml';

const getProfilesDir = () => {
  return path.join(process.cwd(), '..', 'configs', 'writer-profiles');
};

// GET /api/profiles - List all profiles
export async function GET() {
  try {
    const profilesDir = getProfilesDir();

    try {
      await fs.access(profilesDir);
    } catch {
      await fs.mkdir(profilesDir, { recursive: true });
    }

    const files = await fs.readdir(profilesDir);
    const profiles = [];

    for (const file of files) {
      if (file.endsWith('.yaml') || file.endsWith('.yml')) {
        const filePath = path.join(profilesDir, file);
        const content = await fs.readFile(filePath, 'utf8');
        const data = yaml.load(content) as Record<string, unknown>;
        const name = file.replace(/\.ya?ml$/, '');

        const company = data.company as Record<string, string> | undefined;
        const seo = data.seo as Record<string, string> | undefined;

        profiles.push({
          name,
          fileName: file,
          company: company?.name || 'Unknown',
          website: company?.website || '',
          searchEngine: seo?.search_engine || 'Google',
        });
      }
    }

    return NextResponse.json(profiles);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// POST /api/profiles - Create new profile
export async function POST(request: NextRequest) {
  try {
    const { name, data } = await request.json();

    if (!name || !data) {
      return NextResponse.json({ error: 'Name and data are required' }, { status: 400 });
    }

    const safeName = name.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();
    const profilesDir = getProfilesDir();
    const filePath = path.join(profilesDir, `${safeName}.yaml`);

    try {
      await fs.access(filePath);
      return NextResponse.json({ error: 'Profile already exists' }, { status: 409 });
    } catch {
      // File doesn't exist, we can create it
    }

    const yamlContent = yaml.dump(data, { lineWidth: -1, quotingType: '"' });
    await fs.writeFile(filePath, yamlContent);

    return NextResponse.json({ name: safeName, message: 'Profile created successfully' }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
