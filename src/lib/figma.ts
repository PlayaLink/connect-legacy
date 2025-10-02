// Figma API utilities
export const getFigmaApiToken = () => {
  return import.meta.env.VITE_FIGMA_API_TOKEN
}

export const getFigmaHeaders = () => {
  const token = getFigmaApiToken()
  if (!token) {
    throw new Error('Figma API token not found. Please set VITE_FIGMA_API_TOKEN in your .env.local file')
  }
  
  return {
    'X-Figma-Token': token,
    'Content-Type': 'application/json'
  }
}
