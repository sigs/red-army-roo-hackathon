import * as vscode from 'vscode';
import fetch from 'node-fetch';

export interface Vulnerability {
    line: number;
    message: string;
    severity: 'error' | 'warning' | 'info' | 'hint';
}

/**
 * Sends code to the Requesty API for vulnerability analysis.
 * @param code The source code to analyze.
 * @returns A promise that resolves to an array of vulnerabilities.
 */
export async function analyzeCode(code: string): Promise<Vulnerability[]> {
    const config = vscode.workspace.getConfiguration('vulnerability-linter');
    const apiEndpoint = config.get<string>('requestyApiEndpoint');

    if (!apiEndpoint) {
        console.error('Requesty API endpoint is not configured.');
        return [];
    }

    try {
        const response = await fetch(apiEndpoint, {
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
    } catch (error) {
        console.error('Failed to communicate with Requesty API:', error);
        return [];
    }
}