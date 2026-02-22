/**
 * Normalizes file paths to a consistent Unix-style format.
 * Handles Windows paths (C:\...), WSL paths (\\wsl.localhost\...), and Unix paths (/...).
 */
export declare function normalizePath(path: string): string;
