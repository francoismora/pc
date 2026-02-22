import { normalizePath } from '@pc/core';
import * as fs from 'fs';
import pdf from 'pdf-parse';

export async function extractPdf(filePath: string): Promise<string> {
  const normalizedPath = normalizePath(filePath);
  const dataBuffer = fs.readFileSync(normalizedPath);
  const data = await pdf(dataBuffer);
  return data.text;
}