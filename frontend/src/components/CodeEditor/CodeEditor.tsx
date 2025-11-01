'use client'

import { Editor } from '@monaco-editor/react'
import { useState, useRef } from 'react'

interface CodeEditorProps {
  language: string
  value: string
  onChange: (value: string) => void
  onMount?: (editor: any) => void
}

export default function CodeEditor({ language, value, onChange, onMount }: CodeEditorProps) {
  const editorRef = useRef<any>(null)

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor
    if (onMount) {
      onMount(editor)
    }
  }

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      onChange(value)
    }
  }

  return (
    <div className="h-full border border-gray-300 rounded-lg overflow-hidden">
      <Editor
        height="100%"
        language={language}
        value={value}
        onChange={handleEditorChange}
        onMount={handleEditorDidMount}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on',
          accessibilitySupport: 'on',
        }}
      />
    </div>
  )
}