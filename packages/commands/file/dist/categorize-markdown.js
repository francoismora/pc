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
exports.parseMarkdownCategories = parseMarkdownCategories;
const fs = __importStar(require("fs"));
function parseMarkdownCategories(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');
    const categories = [];
    let currentCategory = null;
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
            }
            else if (level === 2 && currentCategory && currentCategory.subcategories) {
                // Sous-catégorie
                currentCategory.subcategories.push({
                    name,
                    description: '',
                    priority: currentPriority++,
                    parent: currentCategory.name
                });
            }
        }
        else if (currentCategory && line.trim().startsWith('description:')) {
            currentCategory.description = line.replace('description:', '').trim();
        }
        else if (currentCategory && line.trim().startsWith('patterns:')) {
            currentCategory.filePatterns = line.replace('patterns:', '').trim().split(',').map(p => p.trim());
        }
    }
    return categories;
}
