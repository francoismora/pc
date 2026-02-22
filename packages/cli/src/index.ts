#!/usr/bin/env node

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { listFiles, copyFile } from '@pc/commands-file';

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
        );
    }
  )
  .demandCommand(1, 'You need to specify a command')
  .help()
  .argv;