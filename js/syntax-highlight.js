/**
 * Lightweight Syntax Highlighting
 * 
 * Provides simple syntax highlighting for JavaScript code snippets
 * without external dependencies. Works with .code-snippet and .example-code elements.
 */

/**
 * JavaScript keywords to highlight
 */
const JS_KEYWORDS = [
  'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
  'debugger', 'default', 'delete', 'do', 'else', 'export', 'extends',
  'finally', 'for', 'function', 'if', 'import', 'in', 'instanceof',
  'let', 'new', 'return', 'static', 'super', 'switch', 'this', 'throw',
  'try', 'typeof', 'var', 'void', 'while', 'with', 'yield'
];

/**
 * Built-in objects and functions
 */
const JS_BUILTINS = [
  'console', 'Promise', 'Array', 'Object', 'String', 'Number', 'Boolean',
  'Date', 'Math', 'JSON', 'fetch', 'setTimeout', 'setInterval',
  'document', 'window', 'localStorage', 'sessionStorage'
];

/**
 * Initialize syntax highlighting for all code elements
 */
function initSyntaxHighlighting() {
  // Highlight code snippets
  const snippets = document.querySelectorAll('.code-snippet code, .code-snippet pre');
  snippets.forEach(element => {
    if (!element.dataset.highlighted) {
      highlightCode(element);
      element.dataset.highlighted = 'true';
    }
  });
  
  // Highlight interactive example code
  const examples = document.querySelectorAll('.example-code');
  examples.forEach(element => {
    if (!element.dataset.highlighted) {
      highlightCode(element);
      element.dataset.highlighted = 'true';
    }
  });
}

/**
 * Highlight code in an element
 * @param {HTMLElement} element - Element containing code to highlight
 */
function highlightCode(element) {
  const code = element.textContent;
  const highlighted = highlightJavaScript(code);
  element.innerHTML = highlighted;
}

/**
 * Highlight JavaScript code
 * @param {string} code - JavaScript code to highlight
 * @returns {string} HTML with syntax highlighting
 */
function highlightJavaScript(code) {
  // Escape HTML first
  let result = escapeHtml(code);
  
  // Highlight comments (must be done first to avoid highlighting inside comments)
  result = result.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
  result = result.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>');
  
  // Highlight strings (single and double quotes, template literals)
  result = result.replace(/("(?:[^"\\]|\\.)*")/g, '<span class="string">$1</span>');
  result = result.replace(/('(?:[^'\\]|\\.)*')/g, '<span class="string">$1</span>');
  result = result.replace(/(`(?:[^`\\]|\\.)*`)/g, '<span class="string">$1</span>');
  
  // Highlight numbers
  result = result.replace(/\b(\d+\.?\d*)\b/g, '<span class="number">$1</span>');
  
  // Highlight keywords
  JS_KEYWORDS.forEach(keyword => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
    result = result.replace(regex, '<span class="keyword">$1</span>');
  });
  
  // Highlight built-in objects and functions
  JS_BUILTINS.forEach(builtin => {
    const regex = new RegExp(`\\b(${builtin})\\b`, 'g');
    result = result.replace(regex, '<span class="class">$1</span>');
  });
  
  // Highlight function calls (word followed by opening parenthesis)
  result = result.replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?=\()/g, '<span class="function">$1</span>');
  
  // Highlight properties (dot notation)
  result = result.replace(/\.([a-zA-Z_$][a-zA-Z0-9_$]*)/g, '.<span class="property">$1</span>');
  
  // Highlight class names (PascalCase words)
  result = result.replace(/\b([A-Z][a-zA-Z0-9]*)\b/g, '<span class="class">$1</span>');
  
  return result;
}

/**
 * Escape HTML special characters
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Manually highlight a specific element
 * @param {string} selector - CSS selector for element to highlight
 */
function highlightElement(selector) {
  const element = document.querySelector(selector);
  if (element && !element.dataset.highlighted) {
    highlightCode(element);
    element.dataset.highlighted = 'true';
  }
}

/**
 * Re-highlight all code elements (useful after dynamic content changes)
 */
function rehighlightAll() {
  // Remove highlighted flags
  document.querySelectorAll('[data-highlighted]').forEach(el => {
    delete el.dataset.highlighted;
  });
  
  // Re-highlight
  initSyntaxHighlighting();
}

/**
 * Add syntax highlighting to dynamically created code element
 * @param {HTMLElement} element - Element to highlight
 */
function highlightDynamic(element) {
  if (element && !element.dataset.highlighted) {
    highlightCode(element);
    element.dataset.highlighted = 'true';
  }
}

/**
 * Create a highlighted code snippet element
 * @param {string} code - Code to highlight
 * @param {string} language - Language label (e.g., 'JavaScript')
 * @returns {HTMLElement} Code snippet element
 */
function createCodeSnippet(code, language = 'JavaScript') {
  const container = document.createElement('div');
  container.className = 'code-snippet';
  
  if (language) {
    const label = document.createElement('span');
    label.className = 'code-label';
    label.textContent = language;
    container.appendChild(label);
  }
  
  const pre = document.createElement('pre');
  const codeElement = document.createElement('code');
  codeElement.textContent = code;
  pre.appendChild(codeElement);
  container.appendChild(pre);
  
  // Highlight the code
  highlightCode(codeElement);
  codeElement.dataset.highlighted = 'true';
  
  return container;
}

// Initialize syntax highlighting when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSyntaxHighlighting);
} else {
  initSyntaxHighlighting();
}

// Also run on page show (for back/forward cache)
window.addEventListener('pageshow', initSyntaxHighlighting);

// Export functions for use in pages
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initSyntaxHighlighting,
    highlightCode,
    highlightElement,
    rehighlightAll,
    highlightDynamic,
    createCodeSnippet
  };
}
