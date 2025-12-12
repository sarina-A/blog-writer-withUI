import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const getOutputsDir = () => {
  return path.join(process.cwd(), '..', 'outputs');
};

// GET /api/outputs/[name] - Get output for a generator
export async function GET(
  request: NextRequest,
  { params }: { params: { name: string } }
) {
  try {
    const { name } = params;
    const outputDir = path.join(getOutputsDir(), name);

    // Check if output directory exists
    try {
      await fs.access(outputDir);
    } catch {
      return NextResponse.json({
        exists: false,
        message: 'No output found for this generator'
      });
    }

    // Read summary file if exists
    const summaryPath = path.join(outputDir, '00-summary.json');
    let summary = null;
    try {
      const summaryContent = await fs.readFile(summaryPath, 'utf8');
      summary = JSON.parse(summaryContent);
    } catch {
      // Summary doesn't exist, we'll build it from files
    }

    // Read all markdown files
    const files = await fs.readdir(outputDir);
    const outputFiles = [];

    for (const file of files) {
      if (file.endsWith('.md')) {
        const filePath = path.join(outputDir, file);
        const content = await fs.readFile(filePath, 'utf8');
        outputFiles.push({
          name: file,
          content,
        });
      }
    }

    // Sort files by name
    outputFiles.sort((a, b) => a.name.localeCompare(b.name));

    return NextResponse.json({
      exists: true,
      generatorName: name,
      summary,
      files: outputFiles,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
