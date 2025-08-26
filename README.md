# PX to REM Converter

A VS Code extension that provides intelligent px to rem conversion with ghost text suggestions and batch conversion capabilities.

## Features

### 🌟 Ghost Text Suggestions
- Automatically shows rem equivalent when typing px values
- Real-time conversion as you type (e.g., `538px` → `33.625rem //px-to-rem`)
- Non-intrusive ghost text that doesn't interfere with your workflow

### ⚙️ Configurable Settings
- **Base Size**: Set your base font size (default: 16px)
- **Decimal Places**: Control precision of rem values (default: 3)
- **Enable/Disable**: Toggle ghost text suggestions on/off

### 🔄 Batch Conversion
- **Convert Entire Page** command via `Ctrl+Shift+P`
- Converts all px values in the current document to rem
- Shows conversion summary

## Supported File Types

- CSS, SCSS, SASS, LESS, Stylus
- HTML, Vue, Svelte
- JSX, TSX (for CSS-in-JS)

## Installation

1. Open VS Code
2. Go to Extensions (`Ctrl+Shift+X`)
3. Search for "PX to REM Converter"
4. Click Install

## Usage

### Ghost Text Suggestions
Simply type any px value (e.g., `16px`, `24.5px`) and see the rem equivalent appear as ghost text.

### Convert Entire Page
1. Open a file with px values
2. Press `Ctrl+Shift+P` to open command palette
3. Type "Convert entire page" and select the command
4. All px values in the file will be converted to rem

### Configuration
Access settings via:
- `File > Preferences > Settings`
- Search for "PX to REM"

Available settings:
- `pxToRem.baseSize`: Base font size in pixels (default: 16)
- `pxToRem.enabled`: Enable/disable ghost text suggestions (default: true)
- `pxToRem.decimalPlaces`: Number of decimal places in rem values (default: 3)

## Examples

With default base size of 16px:
- `16px` → `1rem`
- `24px` → `1.5rem`
- `538px` → `33.625rem`
- `8.5px` → `0.531rem`

## Requirements

- VS Code 1.74.0 or higher

## Known Issues

None at this time. Please report issues on the GitHub repository.

## Release Notes

### 1.0.0
- Initial release
- Ghost text suggestions for px to rem conversion
- Configurable base size and decimal places
- Convert entire page command
- Support for multiple file types

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details.