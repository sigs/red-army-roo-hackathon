import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Extension Test Suite', () => {
    vscode.window.showInformationMessage('Start all tests.');

    test('Extension should be present', () => {
        assert.ok(vscode.extensions.getExtension('vulnerability-linter'));
    });

    test('Extension should activate', async function() {
        this.timeout(1 * 60 * 1000);
        const extension = vscode.extensions.getExtension('vulnerability-linter');
        assert.ok(extension, "Extension not found");
        await extension.activate();
        assert.ok(extension.isActive, "Extension did not activate");
    });
});