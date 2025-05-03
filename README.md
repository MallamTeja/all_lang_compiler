# Java Live Server

## Project Overview
This project is a live development server designed to provide real-time feedback in the browser for code written in multiple programming languages. It watches source files for changes, recompiles or reruns the code automatically, and streams the output or errors directly to the browser using Server-Sent Events (SSE). This enables developers to see immediate results of their code changes without manually recompiling or running programs.

## Supported Languages
- **Java**: Compiles and runs `.java` files using `javac` and `java`.
- **Python**: Runs `.py` files using the Python interpreter.
- **C++**: Compiles `.cpp` files using `g++` and runs the resulting executable.
- **JavaScript**: Runs `.js` files using Node.js.

## Tech Stack
- **Node.js**: Backend runtime environment.
- **Express**: Web server framework to serve static files and SSE endpoints.
- **Chokidar**: File watcher to monitor source file changes.
- **Server-Sent Events (SSE)**: For pushing real-time output and error messages to the browser.
- **Child Process**: Node.js module to spawn compiler and runtime processes.
- **Frontend**: Simple HTML/CSS/JavaScript UI to display live output for all supported languages.

## Features
- Real-time compilation and execution of code upon file changes.
- Multi-language support (Java, Python, C++, JavaScript).
- Real-time streaming of program output and error messages to the browser.
- Clear separation of output by language with timestamps.
- Simple, dark-themed UI optimized for code output display.
- Uses standard tools and compilers/interpreters available on the system.

## Recommended VS Code Extensions for C++
- C/C++ by Microsoft
- C++ Intellisense
- Code Runner

## Installation and Usage
Please refer to the [INSTALLATION_AND_USAGE.md](./INSTALLATION_AND_USAGE.md) file for detailed setup and usage instructions.

---

This live server project is ideal for developers who want instant feedback while working with multiple programming languages in a single environment.


Follow me on for more usefull repos 

