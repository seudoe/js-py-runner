Build the Init CodeRun Online Compiler Platform



Frontend:

Use TypeScript, JavaScript, React, Tailwind CSS, and any UI libraries. The goal is to create a browser-based code execution platform where users can write, run, and view the output of Python or JavaScript programs — similar to Programiz’s online compiler feature.



Key Pages / Components →  

• Home page (introduction to CodeRun)  

• Code Editor page (with language selector, code editor, run button, and output console)  

• About / Help page (optional)



Notes →  

• Follow best practices:  

o Modular components  

o Reusable UI elements  

o Descriptive variable and function names



• Requirements:

Responsive layout for mobile and desktop 

Accessible controls (keyboard-friendly, ARIA labels, proper contrast) 

Minimal animations for UI transitions (e.g., button clicks, output reveal) 



• Write clean, maintainable code using Next.js / React.

• Placeholder templates can be used for default code snippets.

• Brownie points for syntax highlighting.





Backend:

Implement the backend for the CodeRun platform using Node.js and MongoDB or any other Tech. The backend should handle executing user code and storing user submissions or execution history.



Design the Schemas:  

Key fields:

  • Code (string)

  • Language (Python / JavaScript)

  • User (optional, if authentication is added)

  • Execution Time

  • Output / Error

  • Date of Submission 



Create API Endpoints:

  • POST /run: Execute the provided code and return output or error.

  • POST /save: Save the user’s code and metadata.

  • GET /submissions: Retrieve a list of recent code submissions.

  • GET /submissions/:id: Retrieve a specific code submission by ID.

  • DELETE /submissions/:id: Delete a saved code submission. 



Notes →.

  • Modular Structure: Follow MVC architecture — organize code into controllers, routes, and models.

  • Environment Variables: Securely store sensitive configuration (DB URI, API keys, etc.).

  • RESTful API Design: Use appropriate HTTP methods and response codes.

  • Error Handling: Ensure consistent responses and prevent crashes.

  • Documentation: Document the API using Swagger or Postman.

  • Browine points for Sandboxed code execution

