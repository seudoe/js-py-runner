export const codeTemplates = {
  python: `# Welcome to CodeRun Python Editor
# Write your Python code below and click "Run Code" to execute

def greet(name):
    return f"Hello, {name}! Welcome to CodeRun."

# Example usage
name = "Developer"
message = greet(name)
print(message)

# Try some basic operations
numbers = [1, 2, 3, 4, 5]
squared = [x**2 for x in numbers]
print(f"Original numbers: {numbers}")
print(f"Squared numbers: {squared}")`,

  javascript: `// Welcome to CodeRun JavaScript Editor
// Write your JavaScript code below and click "Run Code" to execute

function greet(name) {
    return \`Hello, \${name}! Welcome to CodeRun.\`;
}

// Example usage
const name = "Developer";
const message = greet(name);
console.log(message);

// Try some basic operations
const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(x => x ** 2);
console.log("Original numbers:", numbers);
console.log("Squared numbers:", squared);

// Example with async/await
async function fetchExample() {
    console.log("This is an example of async JavaScript execution!");
    return "CodeRun supports modern JavaScript features!";
}

fetchExample().then(result => console.log(result));`
}

export function getDefaultCode(language: string): string {
  return codeTemplates[language as keyof typeof codeTemplates] || ''
}