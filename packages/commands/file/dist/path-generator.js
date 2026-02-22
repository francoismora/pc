"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCategorizedPath = generateCategorizedPath;
function generateCategorizedPath(fileName, categories, content) {
    let bestMatch = { name: 'À_classer', priority: -1, description: '' };
    let bestConfidence = 0;
    // Évaluer chaque catégorie
    for (const category of categories) {
        let confidence = 0;
        // Vérifier les patterns de fichier
        if (category.filePatterns) {
            const fileMatch = category.filePatterns.some(pattern => new RegExp(pattern, 'i').test(fileName));
            if (fileMatch)
                confidence += 0.4;
        }
        // Vérifier les patterns de contenu
        if (category.contentPatterns && content) {
            const contentMatch = category.contentPatterns.some(pattern => new RegExp(pattern, 'i').test(content));
            if (contentMatch)
                confidence += 0.6;
        }
        // Priorité basée sur l'ordre d'apparition
        confidence += (1 - (category.priority / categories.length)) * 0.2;
        if (confidence > bestConfidence) {
            bestConfidence = confidence;
            bestMatch = category;
        }
    }
    // Générer le chemin
    const categoryPath = bestMatch.parent
        ? `${bestMatch.parent}/${bestMatch.name}`
        : bestMatch.name;
    return {
        path: categoryPath,
        category: bestMatch,
        confidence: bestConfidence
    };
}
function sanitizeFileName(name) {
    return name.replace(/[^a-zA-Z0-9.\-_]/g, '_')
        .replace(/\s+/g, '_')
        .replace(/_{2,}/g, '_')
        .replace(/^_+|_+$/g, '')
        .substring(0, 255);
}
