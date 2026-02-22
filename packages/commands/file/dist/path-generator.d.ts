import { Category } from './types';
export declare function generateCategorizedPath(fileName: string, categories: Category[], content: string): {
    path: string;
    category: Category;
    confidence: number;
};
