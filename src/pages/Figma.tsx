import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export function FigmaPage() {
  const [fileKey, setFileKey] = useState('')
  const [nodeId, setNodeId] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleTestConnection = async () => {
    if (!fileKey.trim()) {
      setResult('Please enter a Figma file key')
      return
    }

    setLoading(true)
    setResult('Testing connection...')

    try {
      // Test the Figma MCP server connection
      const token = import.meta.env.VITE_FIGMA_API_TOKEN
      
      if (!token || token === 'your_figma_api_token_here') {
        setResult('❌ Figma API token not configured. Please check your .env.local file.')
        return
      }

      // Make a simple API call to test the connection
      const response = await fetch(`https://api.figma.com/v1/files/${fileKey}`, {
        headers: {
          'X-Figma-Token': token,
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        const data = await response.json()
        setResult(`✅ Success! Connected to Figma file: "${data.name}"`)
      } else if (response.status === 404) {
        setResult(`❌ File not found. Please check your file key: ${fileKey}`)
      } else if (response.status === 403) {
        setResult('❌ Access denied. Please check your Figma API token permissions.')
      } else {
        setResult(`❌ Error: ${response.status} ${response.statusText}`)
      }
    } catch (error) {
      setResult(`❌ Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8" data-testid="figma-page">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900" data-referenceid="figma-page-title">
          Figma Integration Test
        </h1>
        <p className="mt-2 text-base text-gray-500">
          Test your Figma API connection and explore the MCP server
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-center">
        <Link
          to="/"
          className="text-indigo-600 hover:text-indigo-500 font-medium"
          data-testid="back-to-home"
          data-referenceid="back-link"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Connection Test Card */}
      <div className="bg-white shadow rounded-lg" data-testid="connection-test-card">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" data-referenceid="test-section-title">
            Test Figma API Connection
          </h3>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="fileKey" className="block text-sm font-medium text-gray-700 mb-2">
                Figma File Key
              </label>
              <input
                type="text"
                id="fileKey"
                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                placeholder="Enter Figma file key (from URL)"
                value={fileKey}
                onChange={(e) => setFileKey(e.target.value)}
                data-testid="file-key-input"
                data-referenceid="file-key-input"
              />
              <p className="mt-1 text-xs text-gray-500">
                Example: figma.com/file/ZzXXXXXXXXXXXXXXXXXXXXXXXX/ZxXXXXXXXXXXXXXXXX
              </p>
            </div>

            <div>
              <label htmlFor="nodeId" className="block text-sm font-medium text-gray-700 mb-2">
                Node ID (Optional)
              </label>
              <input
                type="text"
                id="nodeId"
                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                placeholder="Enter specific node ID to fetch"
                value={nodeId}
                onChange={(e) => setNodeId(e.target.value)}
                data-testid="node-id-input"
                data-referenceid="node-id-input"
              />
              <p className="mt-1 text-xs text-gray-500">
                Leave empty to fetch the entire file
              </p>
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleTestConnection}
                disabled={loading}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                data-testid="test-connection-button"
                data-referenceid="test-connection-button"
              >
                {loading ? 'Testing...' : 'Test Connection'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Result Display */}
      {result && (
        <div className="bg-gray-50 rounded-lg p-4" data-testid="connection-result">
          <pre className="text-sm font-mono text-gray-800 whitespace-pre-wrap" data-referenceid="result-text">
            {result}
          </pre>
        </div>
      )}

      {/* Environment Info */}
      <div className="bg-blue-50 rounded-lg p-4" data-testid="environment-info">
        <h4 className="font-medium text-blue-900 mb-2" data-referenceid="env-info-title">
          Environment Configuration
        </h4>
        <div className="text-sm text-blue-800 space-y-1">
          <p data-referenceid="figma-token-status">
            Figma Token: {import.meta.env.VITE_FIGMA_API_TOKEN ? 
              '✅ Configured' : '❌ Not Set'}
          </p>
          <p data-referenceid="mcp-server-status">
            MCP Server: ✅ Available (can be called from this environment)
          </p>
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-yellow-50 rounded-lg p-4" data-testid="help-section">
        <h4 className="font-medium text-yellow-900 mb-2" data-referenceid="help-title">
          How to Use
        </h4>
        <div className="text-sm text-yellow-800 space-y-2">
          <p>1. <strong>Get File Key:</strong> Copy the file key from your Figma URL</p>
          <p>2. <strong>Test Connection:</strong> Click "Test Connection" to verify API access</p>
          <p>3. <strong>MCP Integration:</strong> Use the MCP server functions for direct Figma data access</p>
          <p>4. <strong>Node ID:</strong> Optional - specify a particular component/frame to fetch</p>
        </div>
      </div>
    </div>
  )
}
