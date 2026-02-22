import { normalizePath } from '@pc/core';
import * as fs from 'fs';
import * as XLSX from 'xlsx';

export async function extractExcel(filePath: string): Promise<string> {
  const normalizedPath = normalizePath(filePath);
  const workbook = XLSX.readFile(normalizedPath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_csv(worksheet);
}