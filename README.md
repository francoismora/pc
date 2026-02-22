# PC - A Modular CLI Tool

`pc` is a modular command-line interface (CLI) tool designed to organize commands in a structured and extensible way. It follows the Unix philosophy of simple, interoperable tools that work well together.

## Features

### 1. Command Organization
The project is structured as a monorepo with the following modules:

- **`@pc/core`**: Core functionalities shared across all commands.
  - **Responsibilities**:
    - Path normalization (Windows/WSL/Unix).
    - Command execution and interoperability.
    - Logging and utilities.

- **`@pc/commands-file`**: File-related commands.
  - **Responsibilities**:
    - `pc file list <path>`: List files in a directory.
    - `pc file copy <src> <dest>`: Copy files.

- **`@pc/cli`**: Main CLI entry point.
  - **Responsibilities**:
    - Parse command-line arguments.
    - Route commands to the appropriate modules.

### 2. Interoperability Between Commands
Commands are designed to be interoperable using Unix pipes and redirections:

- **Standardized Output**: Commands output data in a consistent format (JSON or plaintext).
- **Exit Codes**: Commands return standardized exit codes (`0` for success, non-zero for errors).
- **Pipes**: Commands can be chained using pipes (`|`) for complex workflows.

**Example**:
```bash
pc file list "/tmp" | grep "\.txt$"
```

### 3. Interoperability Between WSL and PowerShell
The tool is designed to work seamlessly across Windows (PowerShell) and Linux (WSL):

- **Path Normalization**: All paths are normalized to a Unix-style format (`/`).
  - Windows paths (`C:\Users\file.txt`) → `/mnt/c/Users/file.txt`.
  - WSL paths (`/home/user/file.txt`) → `/home/user/file.txt`.
  - WSL paths viewed from PowerShell (`\\wsl.localhost\Ubuntu-24.04\home\file.txt`) → `/home/file.txt`.

- **Command Execution**: Commands are executed using Node.js, ensuring cross-platform compatibility.

**Example**:
```bash
# From PowerShell
node packages/cli/dist/index.js file list "C:\Users\file.txt"

# From WSL
node packages/cli/dist/index.js file list "/home/user/file.txt"
```

## Getting Started

### Prerequisites
- Node.js (LTS version)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/francoismora/pc.git
   cd pc
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the project:
   ```bash
   npm run build
   ```

### Usage
```bash
# List files
node packages/cli/dist/index.js file list "/tmp"

# Copy a file
node packages/cli/dist/index.js file copy "source.txt" "destination.txt"
```

## Adding New Commands
When adding new commands, ensure the following:

1. **Interoperability**: Commands should output data in a standardized format and support pipes.
2. **Path Normalization**: Always use `normalizePath` from `@pc/core` to handle paths.
3. **Cross-Platform Compatibility**: Test commands in both PowerShell and WSL.

## License
This project is licensed under the MIT License.
