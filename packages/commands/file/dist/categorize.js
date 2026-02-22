"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.categorizeDocument = categorizeDocument;
const core_1 = require("@pc/core");
const path = __importStar(require("path"));
const categorize_markdown_1 = require("./categorize-markdown");
const path_generator_1 = require("./path-generator");
const commands_extract_1 = require("@pc/commands-extract");
const commands_extract_2 = require("@pc/commands-extract");
const commands_extract_3 = require("@pc/commands-extract");
async function categorizeDocument(filePath, categoriesFile, options = {}) {
    try {
        // 1. Normaliser les chemins
        const normalizedFilePath = (0, core_1.normalizePath)(filePath);
        const normalizedCategoriesFile = (0, core_1.normalizePath)(categoriesFile);
        // 2. Parser les catégories
        const categories = (0, categorize_markdown_1.parseMarkdownCategories)(normalizedCategoriesFile);
        // 3. Extraire le contenu en utilisant les commandes pc extract
        const fileContent = await extractContent(normalizedFilePath);
        // 4. Générer le chemin catégorisé
        const fileName = path.basename(normalizedFilePath);
        const result = (0, path_generator_1.generateCategorizedPath)(fileName, categories, fileContent);
        // 5. Générer le nom de fichier respectant les conventions Unix
        const finalFileName = generateUnixSafeFilename(fileName);
        const finalPath = path.join(result.path, finalFileName).replace(/\\/g, '/');
        // 6. Préparer la sortie
        const output = {
            originalPath: normalizedFilePath,
            categorizedPath: finalPath,
            category: result.category.name,
            confidence: result.confidence,
            extractorUsed: getExtractorForFile(normalizedFilePath),
            timestamp: new Date().toISOString()
        };
        return options.json ? output : finalPath;
    }
    catch (error) {
        console.error(`Categorization failed: ${error}`);
        process.exit(1);
    }
}
async function extractContent(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    switch (ext) {
        case '.pdf':
            return (0, commands_extract_1.extractPdf)(filePath);
        case '.xlsx':
        case '.xls':
            return (0, commands_extract_2.extractExcel)(filePath);
        case '.txt':
        case '.md':
        case '.csv':
            return (0, commands_extract_3.extractText)(filePath);
        default:
            throw new Error(`Unsupported file type: ${ext}`);
    }
}
function getExtractorForFile(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    switch (ext) {
        case '.pdf': return 'pc extract pdf';
        case '.xlsx':
        case '.xls': return 'pc extract excel';
        default: return 'pc extract text';
    }
}
function generateUnixSafeFilename(name) {
    // Remplacer les caractères problématiques pour Unix
    // Garder seulement les caractères alphanumériques, points, tirets et underscores
    return name.replace(/[^a-zA-Z0-9.\-_]/g, '_')
        .replace(/\s+/g, '_')
        .replace(/_{2,}/g, '_')
        .replace(/^_+|_+$/g, '')
        .substring(0, 255);
}
