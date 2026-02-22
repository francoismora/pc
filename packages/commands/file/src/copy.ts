import { normalizePath } from '@pc/core';
import { runCommand } from '@pc/core';

/**
 * Copies a file from source to destination.
 */
export async function copyFile(src: string, dest: string): Promise<void> {
    const normalizedSrc = normalizePath(src);
    const normalizedDest = normalizePath(dest);
    try {
        await runCommand('cp', ['-r', normalizedSrc, normalizedDest]);
    } catch (error) {
        throw new Error(`Failed to copy file: ${error}`);
    }
}