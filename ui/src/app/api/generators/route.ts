import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import yaml from 'js-yaml';

const getGeneratorsDir = () => {
  return path.join(process.cwd(), '..', 'configs', 'generators');
};

// GET /api/generators - List all generators
export async function GET() {
  try {
    const generatorsDir = getGeneratorsDir();

    try {
      await fs.access(generatorsDir);
    } catch {
      await fs.mkdir(generatorsDir, { recursive: true });
    }

    const files = await fs.readdir(generatorsDir);
    const generators = [];

    for (const file of files) {
      if (file.endsWith('.yaml') || file.endsWith('.yml')) {
        const filePath = path.join(generatorsDir, file);
        const content = await fs.readFile(filePath, 'utf8');
        const data = yaml.load(content) as Record<string, unknown>;
        const name = file.replace(/\.ya?ml$/, '');

        generators.push({
          name,
          fileName: file,
          writerProfile: (data.writer_profile as string) || '',
          primaryKeyword: (data.primary_keyword as string) || '',
          runMode: (data.run_mode as string) || 'automatic',
        });
      }
    }

    return NextResponse.json(generators);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// POST /api/generators - Create new generator
export async function POST(request: NextRequest) {
  try {
    const { name, data } = await request.json();

    if (!name || !data) {
      return NextResponse.json({ error: 'Name and data are required' }, { status: 400 });
    }

    const safeName = name.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();
    const generatorsDir = getGeneratorsDir();
    const filePath = path.join(generatorsDir, `${safeName}.yaml`);

    try {
      await fs.access(filePath);
      return NextResponse.json({ error: 'Generator already exists' }, { status: 409 });
    } catch {
      // File doesn't exist, we can create it
    }

    const yamlContent = yaml.dump(data, { lineWidth: -1, quotingType: '"' });
    await fs.writeFile(filePath, yamlContent);

    return NextResponse.json({ name: safeName, message: 'Generator created successfully' }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
