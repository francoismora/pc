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
    - `pc file categorize <file> <categories>`: Categorize documents based on Markdown hierarchy.

- **`@pc/commands-extract`**: Content extraction commands.
  - **Responsibilities**:
    - `pc extract pdf <file>`: Extract text from PDF files.
    - `pc extract excel <file>`: Extract text from Excel files.
    - `pc extract text <file>`: Extract text from plain text files.

- **`@pc/cli`**: Main CLI entry point.
  - **Responsibilities**:
    - Parse command-line arguments.
    - Route commands to the appropriate modules.

### 2. Interoperability Between Commands
Commands are designed to be interoperable using Unix pipes and redirections:

- **Standardized Output**: Commands output data in a consistent format:
  - **JSON mode** (with `--json` flag): Structured data for programmatic use
  - **Plaintext mode** (default): Human-readable output
- **Exit Codes**: Commands return standardized exit codes:
  - `0`: Success
  - `1`: General error
  - `2`: Invalid arguments
  - `3`: File/IO errors
  - `4`: Processing errors
- **Pipes**: Commands can be chained using pipes (`|`) for complex workflows
- **Output Structure**: For categorization commands:
  ```json
  {
    "originalPath": "/path/to/original/file.pdf",
    "categorizedPath": "Banque/Prêts/contrat_2024-01-15.pdf",
    "category": "Banque/Prêts",
    "confidence": 0.95,
    "extractorUsed": "pc extract pdf",
    "timestamp": "2024-01-15T10:30:00Z"
  }
  ```

**Example**:
```bash
# Categorize a document and get JSON output
pc file categorize "document.pdf" categories.md --json

# Chain with other commands
pc file categorize "*.pdf" categories.md | pc file copy --from-stdin "archive/"
```

### 3. Extract Commands
The `pc extract` commands provide content extraction capabilities:

- **`pc extract pdf <file>`**: Extract text from PDF files
- **`pc extract excel <file>`**: Extract text from Excel files
- **`pc extract text <file>`**: Extract text from plain text files

These commands are used internally by the categorization system but can also be used standalone.

**Example**:
```bash
# Extract text from a PDF
pc extract pdf document.pdf

# Use in categorization
pc file categorize document.pdf categories.md
```

### 4. Interoperability Between WSL and PowerShell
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

# Categorize a document
node packages/cli/dist/index.js file categorize "document.pdf" "categories.md"

# Extract content from PDF
node packages/cli/dist/index.js extract pdf "document.pdf"
```

## Adding New Commands
When adding new commands, ensure the following:

1. **Interoperability**: Commands should output data in a standardized format and support pipes.
2. **Path Normalization**: Always use `normalizePath` from `@pc/core` to handle paths.
3. **Cross-Platform Compatibility**: Test commands in both PowerShell and WSL.
4. **Extractors**: For new file types, add corresponding extractors to `@pc/commands-extract`.

## Document Categorization

The categorization system uses Markdown files to define category hierarchies:

```markdown
# Banque
description: Documents bancaires et financiers
patterns: banque, compte, relevé, rib

## Prêts
description: Contrats et documents de prêt
patterns: prêt, emprunt, crédit, contrat_.*\.pdf

## Épargne
description: Documents d'épargne et placements
patterns: livret, assurance-vie, pea

# À_classer
description: Documents non classés
```

Each category can define:
- `description`: Human-readable description
- `patterns`: File name patterns (regex) for automatic matching
- `contentPatterns`: Content-based patterns (optional)

The system prioritizes categories based on their order in the file.

## License
This project is licensed under the MIT License.
