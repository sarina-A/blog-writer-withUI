import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import yaml from 'js-yaml';

const getGeneratorsDir = () => {
  return path.join(process.cwd(), '..', 'configs', 'generators');
};

// GET /api/generators/[name] - Get single generator
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const generatorsDir = getGeneratorsDir();
    const filePath = path.join(generatorsDir, `${name}.yaml`);

    try {
      await fs.access(filePath);
    } catch {
      return NextResponse.json({ error: 'Generator not found' }, { status: 404 });
    }

    const content = await fs.readFile(filePath, 'utf8');
    const data = yaml.load(content);

    return NextResponse.json({ name, data, raw: content });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// PUT /api/generators/[name] - Update generator
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const { data } = await request.json();
    const generatorsDir = getGeneratorsDir();
    const filePath = path.join(generatorsDir, `${name}.yaml`);

    try {
      await fs.access(filePath);
    } catch {
      return NextResponse.json({ error: 'Generator not found' }, { status: 404 });
    }

    const yamlContent = yaml.dump(data, { lineWidth: -1, quotingType: '"' });
    await fs.writeFile(filePath, yamlContent);

    return NextResponse.json({ name, message: 'Generator updated successfully' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// DELETE /api/generators/[name] - Delete generator
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const generatorsDir = getGeneratorsDir();
    const filePath = path.join(generatorsDir, `${name}.yaml`);

    try {
      await fs.access(filePath);
    } catch {
      return NextResponse.json({ error: 'Generator not found' }, { status: 404 });
    }

    await fs.unlink(filePath);

    return NextResponse.json({ message: 'Generator deleted successfully' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
