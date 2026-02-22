import { normalizePath } from '@pc/core';
import * as fs from 'fs';

export async function extractText(filePath: string): Promise<string> {
  const normalizedPath = normalizePath(filePath);
  return fs.readFileSync(normalizedPath, 'utf-8');
}