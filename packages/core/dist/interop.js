"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runCommand = runCommand;
const child_process_1 = require("child_process");
/**
 * Executes a system command and returns its output.
 */
function runCommand(command, args = [], options = {}) {
    return new Promise((resolve, reject) => {
        const process = (0, child_process_1.spawn)(command, args, { stdio: 'pipe', ...options });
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
            }
            else {
                reject(new Error(`Command failed with code ${code}: ${errorOutput}`));
            }
        });
    });
}
