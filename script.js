// Simple script with an intentional "error" that reveals the flag.
// Students should open DevTools -> Console, then click the "Run site diagnostics" button.

// Small, harmless console hints to guide students.
console.log("Welcome to the Simple Console Hunt. Open the Console and click the button labeled 'Run site diagnostics'.");

// A friendly warning style hint
console.warn("Hint: The final message appears as an error in the console.");

// Wire up the button
document.getElementById('diagBtn').addEventListener('click', runDiagnostics);

function runDiagnostics() {
  console.log("Running quick diagnostics...");

  // Stage 1: simulated info
  console.log("Checking site health: OK");

  // Stage 2: a non-fatal warning
  console.warn("Minor issue detected: index.html contains an instructor note (view-source).");

  // Stage 3: intentional 'error' that contains the flag.
  // This throws a JavaScript Error so it appears clearly in the console with a red error message and stack trace.
  // Students must read the error message to get the flag.
  throw new Error("FLAG{CONSOLE_ERROR_FOUND_IT}");
}
