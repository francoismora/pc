import { normalizePath } from '@pc/core';
import { runCommand } from '@pc/core';

/**
 * Lists files in the specified directory.
 */
export async function listFiles(path: string): Promise<string> {
    const normalizedPath = normalizePath(path);
    try {
        return await runCommand('ls', ['-la', normalizedPath]);
    } catch (error) {
        console.error(`Debug: Normalized path is ${normalizedPath}`);
        throw new Error(`Failed to list files: ${error}`);
    }
}