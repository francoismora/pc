import { CategorizationResult } from './types';
export declare function categorizeDocument(filePath: string, categoriesFile: string, options?: {
    json?: boolean;
}): Promise<string | CategorizationResult>;
