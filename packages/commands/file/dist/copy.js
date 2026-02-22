"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.copyFile = copyFile;
const core_1 = require("@pc/core");
const core_2 = require("@pc/core");
/**
 * Copies a file from source to destination.
 */
async function copyFile(src, dest) {
    const normalizedSrc = (0, core_1.normalizePath)(src);
    const normalizedDest = (0, core_1.normalizePath)(dest);
    try {
        await (0, core_2.runCommand)('cp', ['-r', normalizedSrc, normalizedDest]);
    }
    catch (error) {
        throw new Error(`Failed to copy file: ${error}`);
    }
}
