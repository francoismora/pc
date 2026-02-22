"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listFiles = listFiles;
const core_1 = require("@pc/core");
const core_2 = require("@pc/core");
/**
 * Lists files in the specified directory.
 */
async function listFiles(path) {
    const normalizedPath = (0, core_1.normalizePath)(path);
    try {
        return await (0, core_2.runCommand)('ls', ['-la', normalizedPath]);
    }
    catch (error) {
        console.error(`Debug: Normalized path is ${normalizedPath}`);
        throw new Error(`Failed to list files: ${error}`);
    }
}
