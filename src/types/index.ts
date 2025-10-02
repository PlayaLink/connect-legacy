// Common types for the Connect Legacy app

export interface EnvironmentConfig {
  figmaToken?: string
  supabaseUrl?: string
  supabaseAnonKey?: string
}

export interface FigmaFileData {
  name: string
  lastModified: string
  thumbnailUrl?: string
  version: string
}

export interface StatusCheck {
  service: 'supabase' | 'figma' | 'development'
  status: 'loading' | 'connected' | 'disconnected' | 'configured' | 'missing' | 'ready'
  message?: string
}
