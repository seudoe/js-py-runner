'use client'

import { useState, useCallback } from 'react'
import { Play, Save, RotateCcw, Download } from 'lucide-react'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
import CodeEditor from '@/components/CodeEditor/CodeEditor'
import LanguageSelector from '@/components/CodeEditor/LanguageSelector'
import OutputConsole from '@/components/CodeEditor/OutputConsole'
import { codeApi } from '@/utils/api'
import { getDefaultCode } from '@/utils/codeTemplates'

export default function EditorPage() {
  const [language, setLanguage] = useState('python')
  const [code, setCode] = useState(() => getDefaultCode('python'))
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [executionTime, setExecutionTime] = useState<number>()

  const handleLanguageChange = useCallback((newLanguage: string) => {
    setLanguage(newLanguage)
    setCode(getDefaultCode(newLanguage))
    setOutput('')
    setError('')
    setExecutionTime(undefined)
  }, [])

  const handleCodeChange = useCallback((newCode: string) => {
    setCode(newCode)
  }, [])

  const handleRunCode = async () => {
    if (!code.trim()) {
      setError('Please enter some code to execute')
      setOutput('')
      return
    }

    setIsLoading(true)
    setOutput('')
    setError('')
    setExecutionTime(undefined)

    try {
      const result = await codeApi.executeCode({ code, language })
      
      if (result.success) {
        setOutput(result.output || '')
        setError('')
      } else {
        setError(result.error || 'An unknown error occurred')
        setOutput('')
      }
      
      setExecutionTime(result.executionTime)

      // Optionally save the submission
      try {
        await codeApi.saveSubmission({
          code,
          language,
          output: result.output,
          error: result.error,
          executionTime: result.executionTime
        })
      } catch (saveError) {
        console.warn('Failed to save submission:', saveError)
      }
    } catch (err) {
      setError('Failed to execute code. Please check your connection and try again.')
      setOutput('')
      console.error('Execution error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setCode(getDefaultCode(language))
    setOutput('')
    setError('')
    setExecutionTime(undefined)
  }

  const handleSave = () => {
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `code.${language === 'python' ? 'py' : 'js'}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />
      
      <main className="flex-1 p-4">
        <div className="max-w-7xl mx-auto">
          {/* Header Controls */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <LanguageSelector 
                  selectedLanguage={language}
                  onLanguageChange={handleLanguageChange}
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleReset}
                  className="btn-secondary inline-flex items-center text-sm"
                  aria-label="Reset code to template"
                >
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Reset
                </button>
                
                <button
                  onClick={handleSave}
                  className="btn-secondary inline-flex items-center text-sm"
                  aria-label="Download code as file"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Save
                </button>
                
                <button
                  onClick={handleRunCode}
                  disabled={isLoading}
                  className="btn-primary inline-flex items-center text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Execute code"
                >
                  <Play className="w-4 h-4 mr-1" />
                  {isLoading ? 'Running...' : 'Run Code'}
                </button>
              </div>
            </div>
          </div>

          {/* Editor and Output */}
          <div className="grid lg:grid-cols-2 gap-4 h-[calc(100vh-200px)]">
            {/* Code Editor */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                <h2 className="text-sm font-medium text-gray-700">Code Editor</h2>
              </div>
              <div className="h-[calc(100%-40px)]">
                <CodeEditor
                  language={language}
                  value={code}
                  onChange={handleCodeChange}
                />
              </div>
            </div>

            {/* Output Console */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <OutputConsole
                output={output}
                error={error}
                isLoading={isLoading}
                executionTime={executionTime}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}