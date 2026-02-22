import { normalizePath } from '@pc/core';
import * as path from 'path';
import { parseMarkdownCategories } from './categorize-markdown';
import { generateCategorizedPath } from './path-generator';
import { CategorizationResult } from './types';
import { extractPdf } from '@pc/commands-extract';
import { extractExcel } from '@pc/commands-extract';
import { extractText } from '@pc/commands-extract';

export async function categorizeDocument(
  filePath: string,
  categoriesFile: string,
  options: {
    json?: boolean;
  } = {}
): Promise<string | CategorizationResult> {
  try {
    // 1. Normaliser les chemins
    const normalizedFilePath = normalizePath(filePath);
    const normalizedCategoriesFile = normalizePath(categoriesFile);

    // 2. Parser les catégories
    const categories = parseMarkdownCategories(normalizedCategoriesFile);

    // 3. Extraire le contenu en utilisant les commandes pc extract
    const fileContent = await extractContent(normalizedFilePath);

    // 4. Générer le chemin catégorisé
    const fileName = path.basename(normalizedFilePath);
    const result = generateCategorizedPath(fileName, categories, fileContent);

    // 5. Générer le nom de fichier respectant les conventions Unix
    const finalFileName = generateUnixSafeFilename(fileName);
    const finalPath = path.join(result.path, finalFileName).replace(/\\/g, '/');

    // 6. Préparer la sortie
    const output: CategorizationResult = {
      originalPath: normalizedFilePath,
      categorizedPath: finalPath,
      category: result.category.name,
      confidence: result.confidence,
      extractorUsed: getExtractorForFile(normalizedFilePath),
      timestamp: new Date().toISOString()
    };

    return options.json ? output : finalPath;
  } catch (error) {
    console.error(`Categorization failed: ${error}`);
    process.exit(1);
  }
}

async function extractContent(filePath: string): Promise<string> {
  const ext = path.extname(filePath).toLowerCase();

  switch (ext) {
    case '.pdf':
      return extractPdf(filePath);
    case '.xlsx':
    case '.xls':
      return extractExcel(filePath);
    case '.txt':
    case '.md':
    case '.csv':
      return extractText(filePath);
    default:
      throw new Error(`Unsupported file type: ${ext}`);
  }
}

function getExtractorForFile(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case '.pdf': return 'pc extract pdf';
    case '.xlsx':
    case '.xls': return 'pc extract excel';
    default: return 'pc extract text';
  }
}

function generateUnixSafeFilename(name: string): string {
  // Remplacer les caractères problématiques pour Unix
  // Garder seulement les caractères alphanumériques, points, tirets et underscores
  return name.replace(/[^a-zA-Z0-9.\-_]/g, '_')
             .replace(/\s+/g, '_')
             .replace(/_{2,}/g, '_')
             .replace(/^_+|_+$/g, '')
             .substring(0, 255);
}