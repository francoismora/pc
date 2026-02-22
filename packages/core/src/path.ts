/**
 * Normalizes file paths to a consistent Unix-style format.
 * Handles Windows paths (C:\...), WSL paths (\\wsl.localhost\...), and Unix paths (/...).
 */
export function normalizePath(path: string): string {
    // Windows path (e.g., C:\Users\file.txt)
    if (/^[A-Za-z]:/.test(path)) {
        return `/mnt/${path[0].toLowerCase()}${path.substring(2).replace(/\\/g, '/')}`;
    }
    // WSL path viewed from PowerShell (e.g., \\wsl.localhost\Ubuntu-24.04\home\file.txt)
    else if (path.startsWith('\\\\wsl.localhost')) {
        const parts = path.split('\\');
        return parts.slice(3).join('/');
    }
    // Unix path (e.g., /home/file.txt)
    else {
        return path;
    }
}