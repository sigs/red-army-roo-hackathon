import * as vscode from 'vscode';
import { analyzeCode } from './requesty';

export function activate(context: vscode.ExtensionContext) {

    console.log('Congratulations, your extension "vulnerability-linter" is now active!');

    // Create a diagnostic collection to hold our analysis results
    const diagnostics = vscode.languages.createDiagnosticCollection('vulnerability-linter');
    context.subscriptions.push(diagnostics);

    let debounceTimer: NodeJS.Timeout;

    // Listen for changes in the active text editor
    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument(event => {
            console.log('onDidChangeTextDocument event fired:', event);
            if (vscode.window.activeTextEditor && event.document === vscode.window.activeTextEditor.document) {
                clearTimeout(debounceTimer);
                const config = vscode.workspace.getConfiguration('vulnerability-linter');
                const debounceDelay = config.get<number>('debounceDelay', 500);
                debounceTimer = setTimeout(async () => {
                    const vulnerabilities = await analyzeCode(event.document.getText());
                    const newDiagnostics: vscode.Diagnostic[] = vulnerabilities.map(v => {
                        const range = new vscode.Range(v.line - 1, 0, v.line - 1, 100); // Highlight the whole line
                        const severity = v.severity === 'error' ? vscode.DiagnosticSeverity.Error :
                                         v.severity === 'warning' ? vscode.DiagnosticSeverity.Warning :
                                         v.severity === 'info' ? vscode.DiagnosticSeverity.Information :
                                         vscode.DiagnosticSeverity.Hint;
                        return new vscode.Diagnostic(range, v.message, severity);
                    });
                    diagnostics.set(event.document.uri, newDiagnostics);
                }, debounceDelay);
            }
        })
    );
}

export function deactivate() {
    // This function is called when the extension is deactivated
}