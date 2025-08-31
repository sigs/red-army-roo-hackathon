"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeCode = analyzeCode;
const vscode = require("vscode");
const node_fetch_1 = require("node-fetch");
/**
 * Sends code to the Requesty API for vulnerability analysis.
 * @param code The source code to analyze.
 * @returns A promise that resolves to an array of vulnerabilities.
 */
async function analyzeCode(code) {
    const config = vscode.workspace.getConfiguration('vulnerability-linter');
    const apiEndpoint = config.get('requestyApiEndpoint');
    if (!apiEndpoint) {
        console.error('Requesty API endpoint is not configured.');
        return [];
    }
    try {
        const response = await (0, node_fetch_1.default)(apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain',
            },
            body: code,
        });
        if (!response.ok) {
            // Log the error but don't show a disruptive message to the user
            console.error(`Requesty API error: ${response.status} ${response.statusText}`);
            return [];
        }
        const results = await response.json();
        return results.vulnerabilities || [];
    }
    catch (error) {
        console.error('Failed to communicate with Requesty API:', error);
        return [];
    }
}
//# sourceMappingURL=requesty.js.map