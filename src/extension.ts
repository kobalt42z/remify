// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { RemifyCompletionProvider, RemifyHoverProvider } from './providers/completionProvider';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Remify extension is now active!');

	// Supported languages for CSS-like syntax
	const supportedLanguages = [
		'css',
		'scss',
		'sass',
		'less',
		'stylus',
		'postcss'
	];

	// Create providers
	const completionProvider = new RemifyCompletionProvider();
	const hoverProvider = new RemifyHoverProvider();

	// Register completion provider for all supported languages
	for (const language of supportedLanguages) {
		const completionDisposable = vscode.languages.registerCompletionItemProvider(
			{ language, scheme: 'file' },
			completionProvider,
			'px' // Trigger on 'px'
		);
		
		const hoverDisposable = vscode.languages.registerHoverProvider(
			{ language, scheme: 'file' },
			hoverProvider
		);

		context.subscriptions.push(completionDisposable, hoverDisposable);
	}

	// Also register for HTML and other files that might contain inline styles
	const htmlCompletionDisposable = vscode.languages.registerCompletionItemProvider(
		[
			{ language: 'html', scheme: 'file' },
			{ language: 'vue', scheme: 'file' },
			{ language: 'svelte', scheme: 'file' },
			{ language: 'jsx', scheme: 'file' },
			{ language: 'tsx', scheme: 'file' }
		],
		completionProvider,
		'px'
	);

	const htmlHoverDisposable = vscode.languages.registerHoverProvider(
		[
			{ language: 'html', scheme: 'file' },
			{ language: 'vue', scheme: 'file' },
			{ language: 'svelte', scheme: 'file' },
			{ language: 'jsx', scheme: 'file' },
			{ language: 'tsx', scheme: 'file' }
		],
		hoverProvider
	);

	context.subscriptions.push(htmlCompletionDisposable, htmlHoverDisposable);

	// Command to toggle Remify on/off
	const toggleCommand = vscode.commands.registerCommand('remify.toggle', async () => {
		const config = vscode.workspace.getConfiguration('remify');
		const currentState = config.get<boolean>('enabled', true);
		await config.update('enabled', !currentState, vscode.ConfigurationTarget.Global);
		
		const newState = !currentState ? 'enabled' : 'disabled';
		vscode.window.showInformationMessage(`Remify ${newState}`);
	});

	// Command to set base pixel size
	const setBasePixelSizeCommand = vscode.commands.registerCommand('remify.setBasePixelSize', async () => {
		const config = vscode.workspace.getConfiguration('remify');
		const currentSize = config.get<number>('basePixelSize', 16);
		
		const input = await vscode.window.showInputBox({
			prompt: 'Enter base pixel size for rem conversion',
			value: currentSize.toString(),
			validateInput: (value) => {
				const num = parseFloat(value);
				if (isNaN(num) || num <= 0) {
					return 'Please enter a valid positive number';
				}
				return null;
			}
		});

		if (input) {
			const newSize = parseFloat(input);
			await config.update('basePixelSize', newSize, vscode.ConfigurationTarget.Global);
			vscode.window.showInformationMessage(`Base pixel size set to ${newSize}px`);
		}
	});

	context.subscriptions.push(toggleCommand, setBasePixelSizeCommand);

	// Show welcome message
	vscode.window.showInformationMessage(
		'Remify is ready! Type px values in CSS files to see rem conversion suggestions.',
		'Open Settings'
	).then(selection => {
		if (selection === 'Open Settings') {
			vscode.commands.executeCommand('workbench.action.openSettings', 'remify');
		}
	});
}

// This method is called when your extension is deactivated
export function deactivate() {}
