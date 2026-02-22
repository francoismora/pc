import * as fs from 'fs';
import * as path from 'path';
import { Category } from './types';

export function parseMarkdownCategories(filePath: string): Category[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const categories: Category[] = [];
  let currentCategory: Category | null = null;
  let currentPriority = 0;

  for (const line of lines) {
    const headingMatch = line.match(/^(#+)\s+(.+)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const name = headingMatch[2].trim();

      if (level === 1) {
        // Nouvelle catégorie principale
        currentCategory = {
          name,
          description: '',
          priority: currentPriority++,
          subcategories: []
        };
        categories.push(currentCategory);
      } else if (level === 2 && currentCategory && currentCategory.subcategories) {
        // Sous-catégorie
        currentCategory.subcategories.push({
          name,
          description: '',
          priority: currentPriority++,
          parent: currentCategory.name
        });
      }
    } else if (currentCategory && line.trim().startsWith('description:')) {
      currentCategory.description = line.replace('description:', '').trim();
    } else if (currentCategory && line.trim().startsWith('patterns:')) {
      currentCategory.filePatterns = line.replace('patterns:', '').trim().split(',').map(p => p.trim());
    }
  }

  return categories;
}