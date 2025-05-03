# Java Live Server - Installation and Usage Instructions

## Prerequisites
- Node.js and npm installed
- Java Development Kit (JDK) installed and available in your system PATH

## Setup Steps

1. Create a new directory for your project and navigate into it:
```bash
mkdir java-live-server
cd java-live-server
```

2. Copy the following files into this directory:
- `Main.java` (sample Java program)
- `server.js` (Node.js server to watch and run Java code)
- `package.json` (Node.js dependencies and scripts)
- `public/index.html` (client to display live output)

3. Install the required Node.js dependencies:
```bash
npm install
```

4. Start the server:
```bash
npm start
```

5. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

- Edit the `Main.java` file in your preferred code editor.
- As soon as you save changes, the server will automatically:
  - Compile the Java code
  - Run the compiled program
  - Send the output or any errors to your browser in real-time
- Watch the browser page update instantly with the new output or error messages.

## Example Workflow

- Start with the provided `Main.java` sample.
- Open it in your preferred code editor.
- Make changes such as adding calculations or print statements.
- Save the file.
- See the output update live in your browser.

## Extension Ideas

You can extend this basic implementation with:

- Support for multiple Java files: Modify the watcher to track all `.java` files in a directory.
- Custom configuration: Add command-line arguments or a config file to set port, target directory, etc.
- Build tool integration: Add support for Maven or Gradle projects.
- Syntax highlighting: Enhance the browser output with syntax highlighting.
- Error line highlighting: Add visual indicators for which lines caused errors.

---

This setup provides a solid foundation for a Java live development environment that makes coding in Java feel more interactive and responsive, similar to front-end development experiences.
