import { spawn, SpawnOptions } from 'child_process';

/**
 * Executes a system command and returns its output.
 */
export function runCommand(command: string, args: string[] = [], options: SpawnOptions = {}): Promise<string> {
    return new Promise((resolve, reject) => {
        const process = spawn(command, args, { stdio: 'pipe', ...options });
        let output = '';
        let errorOutput = '';

        if (process.stdout) {
            process.stdout.on('data', (data) => {
                output += data.toString();
            });
        }

        if (process.stderr) {
            process.stderr.on('data', (data) => {
                errorOutput += data.toString();
            });
        }

        process.on('close', (code) => {
            if (code === 0) {
                resolve(output);
            } else {
                reject(new Error(`Command failed with code ${code}: ${errorOutput}`));
            }
        });
    });
}