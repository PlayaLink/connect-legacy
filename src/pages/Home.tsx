import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { getFigmaApiToken } from '../lib/figma'

export function HomePage() {
  const [supabaseStatus, setSupabaseStatus] = useState<'loading' | 'connected' | 'disconnected'>('loading')
  const [figmaTokenStatus, setFigmaTokenStatus] = useState<'loading' | 'configured' | 'missing'>('loading')

  useEffect(() => {
    // Check Supabase connection
    const checkSupabase = async () => {
      try {
        const { data, error } = await supabase.from('pg_tables').select('*').limit(1)
        if (error) {
          setSupabaseStatus('disconnected')
        } else {
          setSupabaseStatus('connected')
        }
      } catch {
        setSupabaseStatus('disconnected')
      }
    }

    // Check Figma token
    try {
      const token = getFigmaApiToken()
      if (token && token !== 'your_figma_api_token_here') {
        setFigmaTokenStatus('configured')
      } else {
        setFigmaTokenStatus('missing')
      }
    } catch {
      setFigmaTokenStatus('missing')
    }

    checkSupabase()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
      case 'configured':
        return 'text-green-600'
      case 'disconnected':
      case 'missing':
        return 'text-red-600'
      default:
        return 'text-yellow-600'
    }
  }

  return (
    <div className="space-y-8" data-testid="home-page">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl" data-referenceid="hero-title">
          Welcome to Connect Legacy
        </h1>
        <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0" data-referenceid="hero-subtitle">
          A full-stack React app with Supabase, Figma integration, and modern tooling
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" data-testid="status-cards">
        {/* Supabase Status */}
        <div className="bg-white overflow-hidden shadow rounded-lg" data-referenceid="supabase-status-card">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">S</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Supabase Database
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    <span className={getStatusColor(supabaseStatus)} data-referenceid="supabase-status">
                      {supabaseStatus === 'loading' && 'Checking...'}
                      {supabaseStatus === 'connected' && 'Connected'}
                      {supabaseStatus === 'disconnected' && 'Not Connected'}
                    </span>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Figma Status */}
        <div className="bg-white overflow-hidden shadow rounded-lg" data-referenceid="figma-status-card">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">F</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Figma API
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    <span className={getStatusColor(figmaTokenStatus)} data-referenceid="figma-status">
                      {figmaTokenStatus === 'loading' && 'Checking...'}
                      {figmaTokenStatus === 'configured' && 'Configured'}
                      {figmaTokenStatus === 'missing' && 'Token Missing'}
                    </span>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Development Status */}
        <div className="bg-white overflow-hidden shadow rounded-lg" data-referenceid="dev-status-card">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">D</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                  <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Development
                  </dt>
                  <dd className="text-lg font-medium text-gray-900 text-green-600" data-referenceid="dev-status">
                    Ready
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="text-center" data-testid="quick-actions">
        <div className="inline-flex rounded-md shadow">
          <a
            href="/figma"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 mr-2"
            data-testid="figma-link"
            data-referenceid="figma-action-button"
          >
            Test Figma Integration
          </a>
          <button
            onClick={() => window.open('https://supabase.com/dashboard/start', '_blank')}
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            data-testid="supabase-setup-link"
            data-referenceid="supabase-action-button"
          >
            Setup Supabase
          </button>
        </div>
      </div>

      {/* Environment Info */}
      <div className="bg-gray-100 rounded-lg p-4" data-testid="env-info">
        <h3 className="text-lg font-medium text-gray-900 mb-2" data-referenceid="env-info-title">
          Environment Configuration
        </h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p data-referenceid="figma-env-status">
            Figma Token: {figmaTokenStatus === 'configured' ? '✅ Configured' : '❌ Not Set'}
          </p>
          <p data-referenceid="supabase-env-status">
            Supabase: {supabaseStatus === 'connected' ? '✅ Connected' : '❌ Not Connected'}
          </p>
        </div>
      </div>
    </div>
  )
}
