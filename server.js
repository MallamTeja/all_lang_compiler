const express = require('express');
const chokidar = require('chokidar');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
let clients = [];

// Serve static files from the public directory
app.use(express.static('public'));

// SSE endpoint
app.get('/events', (req, res) => {
  // Set headers for Server-Sent Events
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  // Add this client to our active clients list
  clients.push(res);
  
  // Remove client when connection closes
  req.on('close', () => {
    clients = clients.filter(client => client !== res);
  });
});

// Function to send output to all connected clients with language info
function sendOutput(lang, type, message) {
  clients.forEach(client => {
    client.write(`event: ${type}\ndata: ${JSON.stringify({ lang, message })}\n\n`);
  });
}

// Function to compile and run Java code
function compileAndRunJava() {
  const javaFile = 'Main.java';
  
  // First, compile the Java file
  const javac = spawn('javac', [javaFile]);
  
  let compileError = '';
  javac.stderr.on('data', data => {
    compileError += data.toString();
  });
  
  javac.on('close', (code) => {
    if (code !== 0) {
      // If compilation failed, send error to clients
      sendOutput('java', 'error', compileError);
      return;
    }
    
    // If compilation successful, run the Java program
    const java = spawn('java', ['Main']);
    
    let output = '';
    let runtimeError = '';
    
    java.stdout.on('data', data => {
      output += data.toString();
    });
    
    java.stderr.on('data', data => {
      runtimeError += data.toString();
    });
    
    java.on('close', () => {
      if (runtimeError) {
        sendOutput('java', 'error', runtimeError);
      } else {
        sendOutput('java', 'output', output);
      }
    });
  });
}

// Function to run Python code
function runPython() {
  const pythonFile = 'Main.py';
  const python = spawn('python', [pythonFile]);

  let output = '';
  let error = '';

  python.stdout.on('data', data => {
    output += data.toString();
  });

  python.stderr.on('data', data => {
    error += data.toString();
  });

  python.on('close', () => {
    if (error) {
      sendOutput('python', 'error', error);
    } else {
      sendOutput('python', 'output', output);
    }
  });
}

// Function to compile and run C++ code
function compileAndRunCpp() {
  const cppFile = 'Main.cpp';
  const exeFile = 'Main.exe';

  // Compile the C++ file
  const gpp = spawn('g++', [cppFile, '-o', exeFile]);

  let compileError = '';
  gpp.stderr.on('data', data => {
    compileError += data.toString();
  });

  gpp.on('error', (err) => {
    sendOutput('cpp', 'error', `Failed to start g++ compiler: ${err.message}`);
  });

  gpp.on('close', (code) => {
    if (code !== 0) {
      sendOutput('cpp', 'error', compileError);
      return;
    }

    // Run the compiled executable
    const exe = spawn(`./${exeFile}`);

    let output = '';
    let runtimeError = '';

    exe.stdout.on('data', data => {
      output += data.toString();
    });

    exe.stderr.on('data', data => {
      runtimeError += data.toString();
    });

    exe.on('error', (err) => {
      sendOutput('cpp', 'error', `Failed to run executable: ${err.message}`);
    });

    exe.on('close', () => {
      if (runtimeError) {
        sendOutput('cpp', 'error', runtimeError);
      } else {
        sendOutput('cpp', 'output', output);
      }
    });
  });
}

// Function to run JavaScript code
function runJavaScript() {
  const jsFile = 'Main.js';
  const node = spawn('node', [jsFile]);

  let output = '';
  let error = '';

  node.stdout.on('data', data => {
    output += data.toString();
  });

  node.stderr.on('data', data => {
    error += data.toString();
  });

  node.on('close', () => {
    if (error) {
      sendOutput('javascript', 'error', error);
    } else {
      sendOutput('javascript', 'output', output);
    }
  });
}

// Set up file watcher for all four files
const watcher = chokidar.watch(['Main.java', 'Main.py', 'Main.cpp', 'Main.js'], {
  persistent: true,
  ignoreInitial: true
});

// When a file changes, recompile/run the appropriate language
watcher.on('change', (filePath) => {
  console.log(`File ${filePath} has been changed, recompiling/running...`);
  if (filePath.endsWith('.java')) {
    compileAndRunJava();
  } else if (filePath.endsWith('.py')) {
    runPython();
  } else if (filePath.endsWith('.cpp')) {
    compileAndRunCpp();
  } else if (filePath.endsWith('.js')) {
    runJavaScript();
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Live server running at http://localhost:${PORT}`);
  // Initial run for all languages
  compileAndRunJava();
  runPython();
  compileAndRunCpp();
  runJavaScript();
});
