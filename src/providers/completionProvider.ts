import * as vscode from 'vscode';
import { PxToRemConverter, ConversionResult } from '../utils/converter';

export class RemifyCompletionProvider implements vscode.CompletionItemProvider {
  private converter: PxToRemConverter;

  constructor() {
    this.converter = new PxToRemConverter();
    this.updateConfigFromSettings();
  }

  private updateConfigFromSettings(): void {
    const config = vscode.workspace.getConfiguration('remify');
    const basePixelSize = config.get<number>('basePixelSize', 16);
    const precision = config.get<number>('precision', 3);
    
    this.converter.updateConfig(basePixelSize, precision);
  }

  async provideCompletionItems(
    document: vscode.TextDocument,
    position: vscode.Position,
    token: vscode.CancellationToken,
    context: vscode.CompletionContext
  ): Promise<vscode.CompletionItem[]> {
    
    // Check if remify is enabled
    const config = vscode.workspace.getConfiguration('remify');
    if (!config.get<boolean>('enabled', true)) {
      return [];
    }

    // Update config in case it changed
    this.updateConfigFromSettings();

    const lineText = document.lineAt(position.line).text;
    const textBeforeCursor = lineText.substring(0, position.character);
    
    // Look for px values being typed with more flexible regex
    const pxMatch = textBeforeCursor.match(/(\d+(?:\.\d+)?)px$/i);
    
    if (!pxMatch) {
      // Also try to detect px values in the middle of typing
      const partialMatch = textBeforeCursor.match(/(\d+(?:\.\d+)?)p$/i);
      if (partialMatch) {
        // User is typing 'p' after a number, suggest completion
        const number = partialMatch[1];
        const conversion = this.converter.parseAndConvert(`${number}px`);
        if (conversion) {
          return this.createPartialCompletionItems(conversion, position, number);
        }
      }
      return [];
    }

    const pxValue = pxMatch[1] + 'px';
    const conversion = this.converter.parseAndConvert(pxValue);
    
    if (!conversion) {
      return [];
    }

    return this.createCompletionItems(conversion, position);
  }

  private createPartialCompletionItems(conversion: ConversionResult, position: vscode.Position, typedNumber: string): vscode.CompletionItem[] {
    const items: vscode.CompletionItem[] = [];

    // Complete 'px' first
    const pxItem = new vscode.CompletionItem(`${typedNumber}px`, vscode.CompletionItemKind.Value);
    pxItem.detail = 'Complete pixel value';
    pxItem.sortText = '0';
    
    const lineText = vscode.window.activeTextEditor?.document.lineAt(position.line).text || '';
    const beforeCursor = lineText.substring(0, position.character);
    const numberMatch = beforeCursor.match(/(\d+(?:\.\d+)?)p$/i);
    
    if (numberMatch) {
      const startPos = new vscode.Position(position.line, position.character - 1); // Just the 'p'
      pxItem.range = new vscode.Range(startPos, position);
      pxItem.insertText = 'px';
    }
    
    items.push(pxItem);

    // Then suggest rem conversion
    const remItem = new vscode.CompletionItem(
      `${typedNumber}px → ${conversion.remValue}`,
      vscode.CompletionItemKind.Value
    );
    remItem.detail = `Convert to ${conversion.remValue}`;
    remItem.documentation = new vscode.MarkdownString(
      `Convert **${typedNumber}px** to **${conversion.remValue}**`
    );
    
    if (numberMatch) {
      const startPos = new vscode.Position(position.line, position.character - numberMatch[1].length - 1);
      remItem.range = new vscode.Range(startPos, position);
      remItem.insertText = conversion.remValue;
    }
    
    remItem.sortText = '1';
    items.push(remItem);

    return items;
  }

  private createCompletionItems(conversion: ConversionResult, position: vscode.Position): vscode.CompletionItem[] {
    const items: vscode.CompletionItem[] = [];

    // Main completion item for rem conversion
    const remItem = new vscode.CompletionItem(
      `Convert to ${conversion.remValue}`,
      vscode.CompletionItemKind.Value
    );

    remItem.detail = `${conversion.originalValue} → ${conversion.remValue}`;
    remItem.documentation = new vscode.MarkdownString(
      `Convert **${conversion.originalValue}** to **${conversion.remValue}**\n\n` +
      `Base size: ${this.converter['basePixelSize']}px = 1rem`
    );

    // Calculate the range to replace (the px value)
    const lineText = vscode.window.activeTextEditor?.document.lineAt(position.line).text || '';
    const beforeCursor = lineText.substring(0, position.character);
    const pxMatch = beforeCursor.match(/(\d+(?:\.\d+)?)px$/i);
    
    if (pxMatch) {
      const startPos = new vscode.Position(position.line, position.character - pxMatch[0].length);
      remItem.range = new vscode.Range(startPos, position);
      remItem.insertText = conversion.remValue;
    }

    remItem.sortText = '0'; // High priority
    remItem.filterText = conversion.originalValue;

    items.push(remItem);

    // Additional items for common conversions if it's a round number
    if (conversion.pixelValue % 1 === 0) {
      const commonConversions = this.getCommonConversions(conversion.pixelValue);
      items.push(...commonConversions.map((conv, index) => {
        const item = new vscode.CompletionItem(
          `${conv.originalValue} → ${conv.remValue}`,
          vscode.CompletionItemKind.Value
        );
        item.detail = `Common conversion`;
        item.documentation = new vscode.MarkdownString(
          `**${conv.originalValue}** = **${conv.remValue}**`
        );
        
        if (pxMatch) {
          const startPos = new vscode.Position(position.line, position.character - pxMatch[0].length);
          item.range = new vscode.Range(startPos, position);
          item.insertText = conv.remValue;
        }
        
        item.sortText = `${index + 1}`;
        return item;
      }));
    }

    return items;
  }

  private getCommonConversions(currentPx: number): ConversionResult[] {
    const commonValues = [8, 12, 14, 16, 18, 20, 24, 32, 48, 64];
    const results: ConversionResult[] = [];
    
    for (const px of commonValues) {
      if (px !== currentPx) {
        const conversion = this.converter.parseAndConvert(`${px}px`);
        if (conversion) {
          results.push(conversion);
        }
      }
      
      // Limit to 5 suggestions to avoid clutter
      if (results.length >= 5) {
        break;
      }
    }
    
    return results;
  }
}

export class RemifyHoverProvider implements vscode.HoverProvider {
  private converter: PxToRemConverter;

  constructor() {
    this.converter = new PxToRemConverter();
  }

  provideHover(
    document: vscode.TextDocument,
    position: vscode.Position,
    token: vscode.CancellationToken
  ): vscode.ProviderResult<vscode.Hover> {
    
    const config = vscode.workspace.getConfiguration('remify');
    if (!config.get<boolean>('enabled', true)) {
      return null;
    }

    // Update config
    const basePixelSize = config.get<number>('basePixelSize', 16);
    const precision = config.get<number>('precision', 3);
    this.converter.updateConfig(basePixelSize, precision);

    const wordRange = document.getWordRangeAtPosition(position, /\d+(?:\.\d+)?px/i);
    if (!wordRange) {
      return null;
    }

    const word = document.getText(wordRange);
    const conversion = this.converter.parseAndConvert(word);
    
    if (!conversion) {
      return null;
    }

    const markdown = new vscode.MarkdownString();
    markdown.appendMarkdown(`**${conversion.originalValue}** = **${conversion.remValue}**\n\n`);
    markdown.appendMarkdown(`Base size: ${basePixelSize}px = 1rem`);
    
    return new vscode.Hover(markdown, wordRange);
  }
}
