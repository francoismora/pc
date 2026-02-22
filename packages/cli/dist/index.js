#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
    })
        .command('categorize <filePath> <categoriesFile>', 'Categorize a document based on Markdown category description', (yargs) => {
        return yargs
            .positional('filePath', {
            describe: 'Path to the document to categorize',
            type: 'string',
        })
            .positional('categoriesFile', {
            describe: 'Markdown file describing the categories hierarchy',
            type: 'string',
        })
            .option('json', {
            describe: 'Output result in JSON format',
            type: 'boolean',
            default: false,
        });
    }, async (argv) => {
        try {
            const { filePath, categoriesFile, json } = argv;
            const result = await (0, commands_file_1.categorizeDocument)(filePath, categoriesFile, {
                json: json,
            });
            console.log(json ? JSON.stringify(result, null, 2) : result);
        }
        catch (error) {
            console.error('Categorization failed:', error);
            process.exit(1);
        }
    });
})
    .command('extract <type> <filePath>', 'Extract content from files', (yargs) => {
    return yargs
        .positional('type', {
        describe: 'Type of file to extract (pdf, excel, text)',
        type: 'string',
        choices: ['pdf', 'excel', 'text'],
    })
        .positional('filePath', {
        describe: 'Path to the file to extract',
        type: 'string',
    });
}, async (argv) => {
    try {
        const { type, filePath } = argv;
        const { normalizePath } = await Promise.resolve().then(() => __importStar(require('@pc/core')));
        const normalizedPath = normalizePath(filePath);
        let content;
        switch (type) {
            case 'pdf':
                const { extractPdf } = await Promise.resolve().then(() => __importStar(require('@pc/commands-extract')));
                content = await extractPdf(normalizedPath);
                break;
            case 'excel':
                const { extractExcel } = await Promise.resolve().then(() => __importStar(require('@pc/commands-extract')));
                content = await extractExcel(normalizedPath);
                break;
            case 'text':
                const { extractText } = await Promise.resolve().then(() => __importStar(require('@pc/commands-extract')));
                content = await extractText(normalizedPath);
                break;
        }
        console.log(content);
    }
    catch (error) {
        console.error(`Extraction failed: ${error}`);
        process.exit(1);
    }
})
    .demandCommand(1, 'You need to specify a command')
    .help()
    .argv;
