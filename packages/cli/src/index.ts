#!/usr/bin/env node

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { listFiles, copyFile, categorizeDocument } from '@pc/commands-file';

const argv = yargs(hideBin(process.argv))
  .scriptName('pc')
  .usage('$0 <cmd> [args]')
  .command(
    'file',
    'File operations',
    (yargs) => {
      return yargs
        .command(
          'list [path]',
          'List files in the specified directory',
          (yargs) => {
            return yargs.positional('path', {
              describe: 'Path to list',
              type: 'string',
              default: '.',
            });
          },
          async (argv) => {
            const path = argv.path as string;
            console.log(`Debug: Received path: ${path}`);
            try {
              const result = await listFiles(path);
              console.log(result);
            } catch (error) {
              console.error(`Error: ${error}`);
              process.exit(1);
            }
          }
        )
        .command(
          'copy <src> <dest>',
          'Copy a file from source to destination',
          (yargs) => {
            return yargs
              .positional('src', {
                describe: 'Source file',
                type: 'string',
              })
              .positional('dest', {
                describe: 'Destination file',
                type: 'string',
              });
          },
          async (argv) => {
            const src = argv.src as string;
            const dest = argv.dest as string;
            try {
              await copyFile(src, dest);
              console.log(`File copied from ${src} to ${dest}`);
            } catch (error) {
              console.error(`Error: ${error}`);
              process.exit(1);
            }
          }
        )
        .command(
          'categorize <filePath> <categoriesFile>',
          'Categorize a document based on Markdown category description',
          (yargs) => {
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
          },
          async (argv) => {
            try {
              const { filePath, categoriesFile, json } = argv;
              const result = await categorizeDocument(filePath as string, categoriesFile as string, {
                json: json as boolean,
              });
              console.log(json ? JSON.stringify(result, null, 2) : result);
            } catch (error) {
              console.error('Categorization failed:', error);
              process.exit(1);
            }
          }
        );
    }
  )
  .command(
    'extract <type> <filePath>',
    'Extract content from files',
    (yargs) => {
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
    },
    async (argv) => {
      try {
        const { type, filePath } = argv;
        const { normalizePath } = await import('@pc/core');
        const normalizedPath = normalizePath(filePath as string);

        let content;
        switch (type) {
          case 'pdf':
            const { extractPdf } = await import('@pc/commands-extract');
            content = await extractPdf(normalizedPath);
            break;
          case 'excel':
            const { extractExcel } = await import('@pc/commands-extract');
            content = await extractExcel(normalizedPath);
            break;
          case 'text':
            const { extractText } = await import('@pc/commands-extract');
            content = await extractText(normalizedPath);
            break;
        }

        console.log(content);
      } catch (error) {
        console.error(`Extraction failed: ${error}`);
        process.exit(1);
      }
    }
  )
  .demandCommand(1, 'You need to specify a command')
  .help()
  .argv;