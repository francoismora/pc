#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const yargs_1 = __importDefault(require("yargs"));
const helpers_1 = require("yargs/helpers");
const commands_file_1 = require("@pc/commands-file");
const argv = (0, yargs_1.default)((0, helpers_1.hideBin)(process.argv))
    .scriptName('pc')
    .usage('$0 <cmd> [args]')
    .command('file', 'File operations', (yargs) => {
    return yargs
        .command('list [path]', 'List files in the specified directory', (yargs) => {
        return yargs.positional('path', {
            describe: 'Path to list',
            type: 'string',
            default: '.',
        });
    }, async (argv) => {
        const path = argv.path;
        console.log(`Debug: Received path: ${path}`);
        try {
            const result = await (0, commands_file_1.listFiles)(path);
            console.log(result);
        }
        catch (error) {
            console.error(`Error: ${error}`);
            process.exit(1);
        }
    })
        .command('copy <src> <dest>', 'Copy a file from source to destination', (yargs) => {
        return yargs
            .positional('src', {
            describe: 'Source file',
            type: 'string',
        })
            .positional('dest', {
            describe: 'Destination file',
            type: 'string',
        });
    }, async (argv) => {
        const src = argv.src;
        const dest = argv.dest;
        try {
            await (0, commands_file_1.copyFile)(src, dest);
            console.log(`File copied from ${src} to ${dest}`);
        }
        catch (error) {
            console.error(`Error: ${error}`);
            process.exit(1);
        }
    });
})
    .demandCommand(1, 'You need to specify a command')
    .help()
    .argv;
