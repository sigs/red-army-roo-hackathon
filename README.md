# Red Army

![3d cartoony cyber rat squad, hacking on one computer, big communist star shining above](cover.png)

## Your personal red team

Kind of like a linter, except it tries to exploit your code while you type.

**Once we reach singularity, we better make sure our code isn't trivially exploitable by LLMs.**

It's a fully armed hit squad of North Korean forced IT labourers, hacking away on your box while you type. Or a legion of hackathon participants, in your very own personal computer.

Going forward, all deployed code must be extra hardened and proofed. One weak link is all the AGI needs.

## Features

*   **Real-time Analysis**: Checks your code for vulnerabilities as you type.
*   **Configurable**: Allows you to set the API endpoint and other parameters.
*   **Inline Diagnostics**: Displays vulnerabilities directly in the editor with squiggly lines.

## Installation

1.  Clone this repository.
2.  Run `npm install` to install the dependencies.
3.  Press `F5` to open a new VS Code window with the extension loaded.

## Configuration

You can configure the extension by modifying your VS Code settings (`settings.json`).

*   `vulnerability-linter.requestyApiEndpoint`: The API endpoint for the Requesty vulnerability analysis service.
    *   **Default**: `"https://api.requesty.com/v1/analyze"`
*   `vulnerability-linter.debounceDelay`: The delay in milliseconds before sending a request to the analysis service.
    *   **Default**: `500`

## Development

*   **Run the extension**: Press `F5` to open a new VS Code window with the extension loaded.
*   **Run tests**: Run `npm test` from the command line.

**Enjoy!**