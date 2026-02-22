export interface Category {
    name: string;
    description: string;
    priority: number;
    parent?: string;
    filePatterns?: string[];
    contentPatterns?: string[];
    namingConvention?: string;
    subcategories?: Category[];
}
export interface CategorizationResult {
    originalPath: string;
    categorizedPath: string;
    category: string;
    confidence: number;
    extractorUsed?: string;
    timestamp: string;
}
export interface ContentExtractor {
    extension: string;
    command: string;
    outputType: 'text' | 'json';
}
