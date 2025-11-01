import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface CodeExecutionRequest {
  code: string
  language: string
}

export interface CodeExecutionResponse {
  success: boolean
  output?: string
  error?: string
  executionTime: number
}

export interface CodeSubmission {
  _id: string
  code: string
  language: string
  output?: string
  error?: string
  executionTime: number
  createdAt: string
}

export const codeApi = {
  // Execute code
  executeCode: async (data: CodeExecutionRequest): Promise<CodeExecutionResponse> => {
    const response = await api.post('/run', data)
    return response.data
  },

  // Save code submission
  saveSubmission: async (data: CodeExecutionRequest & { output?: string; error?: string; executionTime: number }) => {
    const response = await api.post('/save', data)
    return response.data
  },

  // Get all submissions
  getSubmissions: async (): Promise<CodeSubmission[]> => {
    const response = await api.get('/submissions')
    return response.data
  },

  // Get specific submission
  getSubmission: async (id: string): Promise<CodeSubmission> => {
    const response = await api.get(`/submissions/${id}`)
    return response.data
  },

  // Delete submission
  deleteSubmission: async (id: string) => {
    const response = await api.delete(`/submissions/${id}`)
    return response.data
  },
}

export default api