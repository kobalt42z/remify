# Remify - Px to Rem Converter

Remify is a VS Code extension that automatically suggests rem conversions for px values in CSS, SCSS, LESS, and other style files. It provides intelligent code completion to help you write responsive CSS with rem units.

## Features

- 🚀 **Automatic Suggestions**: Get rem conversion suggestions as you type px values
- 🎯 **Multi-language Support**: Works with CSS, SCSS, LESS, Stylus, and inline styles
- ⚙️ **Configurable**: Customize base pixel size and decimal precision
- 🔄 **Smart Conversion**: Automatically calculates rem values based on your base size
- 💡 **Hover Information**: Hover over px values to see their rem equivalents
- 🎨 **Common Values**: Suggests frequently used px/rem conversions

## How to Use

1. Open any CSS, SCSS, LESS, or style file
2. Type a pixel value (e.g., `16px`)
3. See automatic suggestions for rem conversion
4. Select the suggestion to replace px with rem

### Example

When you type `16px`, Remify will suggest:
- `Convert to 1rem` (assuming 16px base size)
- Additional common conversions

## Configuration

Access settings via `File > Preferences > Settings` and search for "Remify":

- **Base Pixel Size** (`remify.basePixelSize`): Set your base font size (default: 16px)
- **Precision** (`remify.precision`): Number of decimal places for rem values (default: 3)
- **Enabled** (`remify.enabled`): Enable/disable Remify suggestions (default: true)

Include if your extension adds any VS Code settings through the `contributes.configuration` extension point.

For example:

This extension contributes the following settings:

* `myExtension.enable`: Enable/disable this extension.
* `myExtension.thing`: Set to `blah` to do something.

## Known Issues

Calling out known issues can help limit users opening duplicate issues against your extension.

## Release Notes

Users appreciate release notes as you update your extension.

### 1.0.0

Initial release of ...

### 1.0.1

Fixed issue #.

### 1.1.0

Added features X, Y, and Z.

---

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**
