import { VM } from 'vm2'
import { spawn } from 'child_process'
import { promisify } from 'util'

export interface ExecutionResult {
  success: boolean
  output?: string
  error?: string
  executionTime: number
}

const EXECUTION_TIMEOUT = parseInt(process.env.EXECUTION_TIMEOUT || '10000') // 10 seconds
const MAX_OUTPUT_SIZE = parseInt(process.env.MAX_OUTPUT_SIZE || '10000') // 10KB

export class CodeExecutor {
  static async executePython(code: string): Promise<ExecutionResult> {
    const startTime = Date.now()
    
    return new Promise((resolve) => {
      const pythonProcess = spawn('python3', ['-c', code], {
        timeout: EXECUTION_TIMEOUT,
        stdio: ['pipe', 'pipe', 'pipe'],
      })
      
      let output = ''
      let error = ''
      
      pythonProcess.stdout.on('data', (data) => {
        output += data.toString()
        if (output.length > MAX_OUTPUT_SIZE) {
          pythonProcess.kill()
          resolve({
            success: false,
            error: 'Output size limit exceeded',
            executionTime: Date.now() - startTime,
          })
        }
      })
      
      pythonProcess.stderr.on('data', (data) => {
        error += data.toString()
        if (error.length > MAX_OUTPUT_SIZE) {
          pythonProcess.kill()
          resolve({
            success: false,
            error: 'Error output size limit exceeded',
            executionTime: Date.now() - startTime,
          })
        }
      })
      
      pythonProcess.on('close', (code) => {
        const executionTime = Date.now() - startTime
        
        if (code === 0) {
          resolve({
            success: true,
            output: output.trim(),
            executionTime,
          })
        } else {
          resolve({
            success: false,
            error: error.trim() || 'Process exited with non-zero code',
            executionTime,
          })
        }
      })
      
      pythonProcess.on('error', (err) => {
        resolve({
          success: false,
          error: `Execution error: ${err.message}`,
          executionTime: Date.now() - startTime,
        })
      })
      
      // Handle timeout
      setTimeout(() => {
        if (!pythonProcess.killed) {
          pythonProcess.kill()
          resolve({
            success: false,
            error: 'Execution timeout exceeded',
            executionTime: EXECUTION_TIMEOUT,
          })
        }
      }, EXECUTION_TIMEOUT)
    })
  }
  
  static async executeJavaScript(code: string): Promise<ExecutionResult> {
    const startTime = Date.now()
    
    try {
      // Create a secure VM context
      const vm = new VM({
        timeout: EXECUTION_TIMEOUT,
        sandbox: {
          console: {
            log: (...args: any[]) => {
              output += args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
              ).join(' ') + '\n'
            },
            error: (...args: any[]) => {
              output += 'ERROR: ' + args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
              ).join(' ') + '\n'
            },
            warn: (...args: any[]) => {
              output += 'WARN: ' + args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
              ).join(' ') + '\n'
            },
          },
          setTimeout: (fn: Function, delay: number) => {
            if (delay > 1000) throw new Error('setTimeout delay cannot exceed 1000ms')
            return setTimeout(fn as () => void, delay)
          },
          setInterval: () => {
            throw new Error('setInterval is not allowed')
          },
        },
      })
      
      let output = ''
      
      // Execute the code
      const result = vm.run(code)
      
      // If the code returns a value, add it to output
      if (result !== undefined) {
        output += typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result)
      }
      
      const executionTime = Date.now() - startTime
      
      return {
        success: true,
        output: output.trim(),
        executionTime,
      }
      
    } catch (error: any) {
      const executionTime = Date.now() - startTime
      
      return {
        success: false,
        error: error.message || 'Unknown execution error',
        executionTime,
      }
    }
  }
  
  static async executeCode(code: string, language: string): Promise<ExecutionResult> {
    // Basic input validation
    if (!code || !code.trim()) {
      return {
        success: false,
        error: 'No code provided',
        executionTime: 0,
      }
    }
    
    if (code.length > 50000) {
      return {
        success: false,
        error: 'Code size exceeds maximum limit (50KB)',
        executionTime: 0,
      }
    }
    
    // Security checks for dangerous patterns
    const dangerousPatterns = [
      /import\s+os/i,
      /import\s+subprocess/i,
      /import\s+sys/i,
      /eval\s*\(/i,
      /exec\s*\(/i,
      /__import__/i,
      /process\.exit/i,
      /require\s*\(\s*['"]fs['"]/i,
      /require\s*\(\s*['"]child_process['"]/i,
    ]
    
    for (const pattern of dangerousPatterns) {
      if (pattern.test(code)) {
        return {
          success: false,
          error: 'Code contains potentially dangerous operations',
          executionTime: 0,
        }
      }
    }
    
    switch (language.toLowerCase()) {
      case 'python':
        return this.executePython(code)
      case 'javascript':
        return this.executeJavaScript(code)
      default:
        return {
          success: false,
          error: `Unsupported language: ${language}`,
          executionTime: 0,
        }
    }
  }
}