import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('PX to REM Converter extension is now active');

    // Register inline completion provider for ghost text
    const provider = vscode.languages.registerInlineCompletionItemProvider(
        [
            { scheme: 'file', language: 'css' },
            { scheme: 'file', language: 'scss' },
            { scheme: 'file', language: 'sass' },
            { scheme: 'file', language: 'less' },
            { scheme: 'file', language: 'stylus' },
            { scheme: 'file', language: 'html' },
            { scheme: 'file', language: 'vue' },
            { scheme: 'file', language: 'svelte' },
            { scheme: 'file', language: 'jsx' },
            { scheme: 'file', language: 'tsx' }
        ],
        new PxToRemCompletionProvider()
    );

    // Register convert entire page command
    const convertCommand = vscode.commands.registerCommand('px-to-rem.convertEntirePage', () => {
        convertEntireDocument();
    });

    context.subscriptions.push(provider, convertCommand);
}

class PxToRemCompletionProvider implements vscode.InlineCompletionItemProvider {
    async provideInlineCompletionItems(
        document: vscode.TextDocument,
        position: vscode.Position,
        context: vscode.InlineCompletionContext,
        token: vscode.CancellationToken
    ): Promise<vscode.InlineCompletionItem[]> {
        
        const config = vscode.workspace.getConfiguration('pxToRem');
        const enabled = config.get<boolean>('enabled', true);
        
        if (!enabled) {
            return [];
        }

        const line = document.lineAt(position);
        const textBeforeCursor = line.text.substring(0, position.character);
        
        // Match pattern: number followed by px (e.g., 538px, 16.5px)
        const pxMatch = textBeforeCursor.match(/(\d+(?:\.\d+)?)px$/);
        
        if (!pxMatch) {
            return [];
        }

        const pxValue = parseFloat(pxMatch[1]);
        const baseSize = config.get<number>('baseSize', 16);
        const decimalPlaces = config.get<number>('decimalPlaces', 3);
        
        const remValue = pxValue / baseSize;
        const remFormatted = parseFloat(remValue.toFixed(decimalPlaces));
        
        const completionText = ` → ${remFormatted}rem //px-to-rem`;
        
        const item = new vscode.InlineCompletionItem(completionText);
        item.insertText = ''; // Don't insert anything, just show as ghost text
        
        return [item];
    }
}

function convertEntireDocument() {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
        vscode.window.showErrorMessage('No active editor found');
        return;
    }

    const document = editor.document;
    const config = vscode.workspace.getConfiguration('pxToRem');
    const baseSize = config.get<number>('baseSize', 16);
    const decimalPlaces = config.get<number>('decimalPlaces', 3);

    // Pattern to match px values (e.g., 16px, 24.5px)
    const pxPattern = /(\d+(?:\.\d+)?)px/g;
    
    const text = document.getText();
    let newText = text;
    let replacements = 0;

    newText = text.replace(pxPattern, (match, pxValue) => {
        const px = parseFloat(pxValue);
        const rem = px / baseSize;
        const remFormatted = parseFloat(rem.toFixed(decimalPlaces));
        replacements++;
        return `${remFormatted}rem`;
    });

    if (replacements === 0) {
        vscode.window.showInformationMessage('No px values found to convert');
        return;
    }

    // Apply the changes
    editor.edit(editBuilder => {
        const firstLine = document.lineAt(0);
        const lastLine = document.lineAt(document.lineCount - 1);
        const range = new vscode.Range(
            firstLine.range.start,
            lastLine.range.end
        );
        editBuilder.replace(range, newText);
    }).then(success => {
        if (success) {
            vscode.window.showInformationMessage(
                `Converted ${replacements} px value${replacements !== 1 ? 's' : ''} to rem`
            );
        } else {
            vscode.window.showErrorMessage('Failed to convert px values');
        }
    });
}

export function deactivate() {}