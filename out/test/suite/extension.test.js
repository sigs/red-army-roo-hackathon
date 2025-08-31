"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("assert");
const vscode = require("vscode");
suite('Extension Test Suite', () => {
    vscode.window.showInformationMessage('Start all tests.');
    test('Extension should be present', () => {
        assert.ok(vscode.extensions.getExtension('vulnerability-linter'));
    });
    test('Extension should activate', async function () {
        this.timeout(1 * 60 * 1000);
        const extension = vscode.extensions.getExtension('vulnerability-linter');
        assert.ok(extension, "Extension not found");
        await extension.activate();
        assert.ok(extension.isActive, "Extension did not activate");
    });
});
//# sourceMappingURL=extension.test.js.map