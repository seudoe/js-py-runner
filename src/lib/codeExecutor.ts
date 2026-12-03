import vm from 'node:vm'
import { spawn } from 'node:child_process'

export interface ExecutionResult {
  success: boolean
  output?: string
  error?: string
  executionTime: number
}

function getExecutionTimeout(): number {
  const parsed = Number.parseInt(process.env.EXECUTION_TIMEOUT || '10000', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 10000
}

function getMaxOutputSize(): number {
  const parsed = Number.parseInt(process.env.MAX_OUTPUT_SIZE || '10000', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 10000
}

const DANGEROUS_PATTERNS: RegExp[] = [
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

function formatConsoleArg(arg: unknown): string {
  if (typeof arg === 'object' && arg !== null) {
    try {
      return JSON.stringify(arg, null, 2)
    } catch {
      return String(arg)
    }
  }
  return String(arg)
}

function spawnPythonWithFallback(code: string, command: string, allowFallback: boolean): Promise<ExecutionResult> {
  const startTime = Date.now()
  const executionTimeout = getExecutionTimeout()
  const maxOutputSize = getMaxOutputSize()

  return new Promise((resolve) => {
    let settled = false
    const finish = (result: ExecutionResult) => {
      if (settled) return
      settled = true
      clearTimeout(timeoutHandle)
      resolve(result)
    }

    const pythonProcess = spawn(command, ['-c', code], {
      stdio: ['pipe', 'pipe', 'pipe'],
    })

    let output = ''
    let error = ''

    const timeoutHandle = setTimeout(() => {
      if (!pythonProcess.killed) {
        pythonProcess.kill()
      }
      finish({
        success: false,
        error: 'Execution timeout exceeded',
        executionTime: executionTimeout,
      })
    }, executionTimeout)

    pythonProcess.stdout.on('data', (data) => {
      output += data.toString()
      if (output.length > maxOutputSize) {
        pythonProcess.kill()
        finish({
          success: false,
          error: 'Output size limit exceeded',
          executionTime: Date.now() - startTime,
        })
      }
    })

    pythonProcess.stderr.on('data', (data) => {
      error += data.toString()
      if (error.length > maxOutputSize) {
        pythonProcess.kill()
        finish({
          success: false,
          error: 'Error output size limit exceeded',
          executionTime: Date.now() - startTime,
        })
      }
    })

    pythonProcess.on('close', (exitCode) => {
      const executionTime = Date.now() - startTime
      if (exitCode === 0) {
        finish({
          success: true,
          output: output.trim(),
          executionTime,
        })
      } else {
        finish({
          success: false,
          error: error.trim() || 'Process exited with non-zero code',
          executionTime,
        })
      }
    })

    pythonProcess.on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'ENOENT' && allowFallback) {
        clearTimeout(timeoutHandle)
        settled = true
        void spawnPythonWithFallback(code, 'python3', false).then(resolve)
        return
      }
      finish({
        success: false,
        error: `Execution error: ${err.message}`,
        executionTime: Date.now() - startTime,
      })
    })
  })
}

export class CodeExecutor {
  /**
   * Executes Python source code in a child Python process with timeout and output caps.
   */
  static async executePython(code: string): Promise<ExecutionResult> {
    return spawnPythonWithFallback(code, 'python', true)
  }

  /**
   * Executes JavaScript source code inside an isolated Node vm context with timeout and output caps.
   */
  static async executeJavaScript(code: string): Promise<ExecutionResult> {
    const startTime = Date.now()
    const executionTimeout = getExecutionTimeout()
    const maxOutputSize = getMaxOutputSize()
    const activeTimers = new Set<ReturnType<typeof setTimeout>>()
    let output = ''

    const appendOutput = (prefix: string, args: unknown[]) => {
      output += prefix + args.map(formatConsoleArg).join(' ') + '\n'
      if (output.length > maxOutputSize) {
        throw new Error('Output size limit exceeded')
      }
    }

    try {
      const sandbox = {
        console: {
          log: (...args: unknown[]) => appendOutput('', args),
          error: (...args: unknown[]) => appendOutput('ERROR: ', args),
          warn: (...args: unknown[]) => appendOutput('WARN: ', args),
        },
        setTimeout: (fn: (...args: unknown[]) => void, delay = 0, ...args: unknown[]) => {
          if (delay > 1000) {
            throw new Error('setTimeout delay cannot exceed 1000ms')
          }
          const timer = setTimeout(() => {
            activeTimers.delete(timer)
            fn(...args)
          }, delay)
          activeTimers.add(timer)
          return timer
        },
        clearTimeout: (timer: ReturnType<typeof setTimeout>) => {
          activeTimers.delete(timer)
          clearTimeout(timer)
        },
        setInterval: () => {
          throw new Error('setInterval is not allowed')
        },
      }

      const context = vm.createContext(sandbox, {
        codeGeneration: { strings: false, wasm: false },
      })

      let result = vm.runInContext(code, context, { timeout: executionTimeout })

      // Flush returned Promise chains (e.g. top-level async function().then(...)) within remaining timeout
      if (result !== null && (typeof result === 'object' || typeof result === 'function') && typeof result.then === 'function') {
        const remainingMs = Math.max(1, executionTimeout - (Date.now() - startTime))
        let asyncTimer: ReturnType<typeof setTimeout> | undefined
        try {
          result = await Promise.race([
            result,
            new Promise((_, reject) => {
              asyncTimer = setTimeout(() => reject(new Error('Execution timeout exceeded')), remainingMs)
            }),
          ])
        } finally {
          if (asyncTimer) clearTimeout(asyncTimer)
        }
      }

      if (result !== undefined) {
        output += formatConsoleArg(result)
        if (output.length > maxOutputSize) {
          throw new Error('Output size limit exceeded')
        }
      }

      return {
        success: true,
        output: output.trim(),
        executionTime: Date.now() - startTime,
      }
    } catch (error: unknown) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown execution error',
        executionTime: Date.now() - startTime,
      }
    } finally {
      activeTimers.forEach((timer) => clearTimeout(timer))
      activeTimers.clear()
    }
  }

  /**
   * Validates user code against size/pattern rules and dispatches to the language runtime.
   */
  static async executeCode(code: string, language: string): Promise<ExecutionResult> {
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

    for (const pattern of DANGEROUS_PATTERNS) {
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
