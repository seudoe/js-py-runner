'use client'

import { Terminal, AlertCircle, CheckCircle, Clock } from 'lucide-react'

interface OutputConsoleProps {
  output: string
  error: string
  isLoading: boolean
  executionTime?: number
}

export default function OutputConsole({ output, error, isLoading, executionTime }: OutputConsoleProps) {
  const hasContent = output || error

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-3 bg-gray-800 text-white border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4" />
          <span className="text-sm font-medium">Output Console</span>
        </div>
        {executionTime && (
          <div className="flex items-center space-x-1 text-xs text-gray-300">
            <Clock className="w-3 h-3" />
            <span>{executionTime}ms</span>
          </div>
        )}
      </div>
      
      <div className="flex-1 bg-gray-900 text-gray-100 p-4 overflow-auto font-mono text-sm">
        {isLoading ? (
          <div className="flex items-center space-x-2 text-yellow-400">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-400"></div>
            <span>Executing code...</span>
          </div>
        ) : hasContent ? (
          <div className="space-y-2">
            {error && (
              <div className="flex items-start space-x-2 text-red-400">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold mb-1">Error:</div>
                  <pre className="whitespace-pre-wrap">{error}</pre>
                </div>
              </div>
            )}
            {output && (
              <div className="flex items-start space-x-2 text-green-400">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-semibold mb-1">Output:</div>
                  <pre className="whitespace-pre-wrap text-gray-100">{output}</pre>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-gray-500 italic">
            Click "Run Code" to see the output here...
          </div>
        )}
      </div>
    </div>
  )
}