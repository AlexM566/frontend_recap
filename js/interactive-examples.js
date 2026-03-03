/**
 * Interactive Examples Utilities
 * 
 * Provides safe code execution for interactive examples with:
 * - Safe evaluation in isolated scope
 * - Error handling and display
 * - Output formatting
 * - Async operation support
 */

/**
 * Initialize all interactive examples on the page
 * Call this function when the DOM is loaded
 */
function initInteractiveExamples() {
  const examples = document.querySelectorAll('.interactive-example');
  
  examples.forEach((example, index) => {
    const runButton = example.querySelector('.run-example');
    const outputArea = example.querySelector('.example-output');
    const codeElement = example.querySelector('.example-code');
    
    if (runButton && outputArea && codeElement) {
      // Store the code content
      const code = codeElement.textContent;
      
      // Add click handler
      runButton.addEventListener('click', () => {
        executeExample(code, outputArea, example);
      });
      
      // Add unique ID if not present
      if (!example.id) {
        example.id = `interactive-example-${index}`;
      }
    }
  });
}

/**
 * Execute code from an interactive example
 * @param {string} code - The JavaScript code to execute
 * @param {HTMLElement} outputArea - The element to display output
 * @param {HTMLElement} exampleContainer - The example container element
 */
function executeExample(code, outputArea, exampleContainer) {
  // Clear previous output
  outputArea.textContent = '';
  outputArea.classList.remove('error');
  
  // Create a custom console for capturing output
  const outputLines = [];
  const customConsole = {
    log: (...args) => {
      outputLines.push(formatOutput(args));
    },
    error: (...args) => {
      outputLines.push('Error: ' + formatOutput(args));
    },
    warn: (...args) => {
      outputLines.push('Warning: ' + formatOutput(args));
    },
    info: (...args) => {
      outputLines.push(formatOutput(args));
    }
  };
  
  try {
    // Create a safe execution context
    const executeCode = new Function('console', 'output', `
      'use strict';
      ${code}
    `);
    
    // Execute the code with custom console
    const result = executeCode(customConsole, outputLines);
    
    // Display output
    if (outputLines.length > 0) {
      outputArea.textContent = outputLines.join('\n');
    } else if (result !== undefined) {
      outputArea.textContent = formatOutput([result]);
    } else {
      outputArea.textContent = '✓ Cod executat cu succes';
    }
    
  } catch (error) {
    // Display error
    outputArea.classList.add('error');
    outputArea.textContent = `Error: ${error.message}\n\n${error.stack || ''}`;
  }
}

/**
 * Execute async code from an interactive example
 * @param {string} code - The JavaScript code to execute (can contain await)
 * @param {HTMLElement} outputArea - The element to display output
 */
async function executeAsyncExample(code, outputArea) {
  // Clear previous output
  outputArea.textContent = 'Se execută...';
  outputArea.classList.remove('error');
  
  // Create a custom console for capturing output
  const outputLines = [];
  const customConsole = {
    log: (...args) => {
      outputLines.push(formatOutput(args));
      // Update output in real-time
      outputArea.textContent = outputLines.join('\n');
    },
    error: (...args) => {
      outputLines.push('Error: ' + formatOutput(args));
      outputArea.textContent = outputLines.join('\n');
    },
    warn: (...args) => {
      outputLines.push('Warning: ' + formatOutput(args));
      outputArea.textContent = outputLines.join('\n');
    },
    info: (...args) => {
      outputLines.push(formatOutput(args));
      outputArea.textContent = outputLines.join('\n');
    }
  };
  
  try {
    // Create an async function for execution
    const executeCode = new Function('console', `
      'use strict';
      return (async () => {
        ${code}
      })();
    `);
    
    // Execute the async code
    const result = await executeCode(customConsole);
    
    // Display final output
    if (outputLines.length > 0) {
      outputArea.textContent = outputLines.join('\n');
    } else if (result !== undefined) {
      outputArea.textContent = formatOutput([result]);
    } else {
      outputArea.textContent = '✓ Cod executat cu succes';
    }
    
  } catch (error) {
    // Display error
    outputArea.classList.add('error');
    outputArea.textContent = `Error: ${error.message}\n\n${error.stack || ''}`;
  }
}

/**
 * Format output values for display
 * @param {Array} args - Arguments to format
 * @returns {string} Formatted output string
 */
function formatOutput(args) {
  return args.map(arg => {
    if (arg === null) return 'null';
    if (arg === undefined) return 'undefined';
    if (typeof arg === 'string') return arg;
    if (typeof arg === 'function') return arg.toString();
    if (typeof arg === 'object') {
      try {
        return JSON.stringify(arg, null, 2);
      } catch (e) {
        return String(arg);
      }
    }
    return String(arg);
  }).join(' ');
}

/**
 * Create a delay for demonstration purposes
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Promise that resolves after delay
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Simulate an async operation (useful for examples)
 * @param {any} value - Value to return
 * @param {number} delayMs - Delay in milliseconds
 * @returns {Promise} Promise that resolves with value
 */
function simulateAsync(value, delayMs = 1000) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), delayMs);
  });
}

/**
 * Simulate a fetch request (for examples without real API)
 * @param {string} url - URL to simulate
 * @param {object} options - Fetch options
 * @returns {Promise} Promise that resolves with mock response
 */
function simulateFetch(url, options = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate successful response
      const mockData = {
        userId: 1,
        id: 1,
        title: 'Exemplu de date',
        completed: false
      };
      
      resolve({
        ok: true,
        status: 200,
        json: async () => mockData,
        text: async () => JSON.stringify(mockData)
      });
    }, 500);
  });
}

/**
 * Register a custom example handler
 * Use this for examples that need special setup
 * @param {string} exampleId - ID of the example container
 * @param {Function} handler - Custom handler function
 */
function registerExampleHandler(exampleId, handler) {
  const example = document.getElementById(exampleId);
  if (!example) {
    console.error(`Example with id "${exampleId}" not found`);
    return;
  }
  
  const runButton = example.querySelector('.run-example');
  const outputArea = example.querySelector('.example-output');
  
  if (runButton && outputArea) {
    runButton.addEventListener('click', () => {
      handler(outputArea, example);
    });
  }
}

/**
 * Clear output from an example
 * @param {string} exampleId - ID of the example container
 */
function clearExampleOutput(exampleId) {
  const example = document.getElementById(exampleId);
  if (example) {
    const outputArea = example.querySelector('.example-output');
    if (outputArea) {
      outputArea.textContent = '';
      outputArea.classList.remove('error');
    }
  }
}

/**
 * Add a reset button to an example
 * @param {string} exampleId - ID of the example container
 */
function addResetButton(exampleId) {
  const example = document.getElementById(exampleId);
  if (!example) return;
  
  const controls = example.querySelector('.example-controls');
  if (!controls) return;
  
  const resetButton = document.createElement('button');
  resetButton.className = 'run-example';
  resetButton.textContent = '🔄 Reset';
  resetButton.style.background = 'var(--surface2)';
  resetButton.style.color = 'var(--text)';
  
  resetButton.addEventListener('click', () => {
    clearExampleOutput(exampleId);
  });
  
  controls.appendChild(resetButton);
}

// Initialize examples when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initInteractiveExamples);
} else {
  initInteractiveExamples();
}

// Export functions for use in pages
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initInteractiveExamples,
    executeExample,
    executeAsyncExample,
    registerExampleHandler,
    clearExampleOutput,
    addResetButton,
    delay,
    simulateAsync,
    simulateFetch
  };
}
