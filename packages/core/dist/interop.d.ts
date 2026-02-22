import { SpawnOptions } from 'child_process';
/**
 * Executes a system command and returns its output.
 */
export declare function runCommand(command: string, args?: string[], options?: SpawnOptions): Promise<string>;
