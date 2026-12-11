// URL base compartida para todas las llamadas HTTP del frontend.
const configuredApiBaseUrl =
  import.meta.env.VITE_API_BASE_URL?.trim() ||
  import.meta.env.VITE_API_URL?.trim()

if (!configuredApiBaseUrl && import.meta.env.PROD) {
  throw new Error('Configura VITE_API_BASE_URL o VITE_API_URL para producción')
}

export const API_BASE_URL = configuredApiBaseUrl || 'http://localhost:3000'

// Igual que fetch, pero añade el token guardado en el login.
export function fetchWithAuth(url, options = {}) {
  let token
  try {
    token = JSON.parse(localStorage.getItem('tt_auth_user'))?.token
  } catch {
    token = null
  }

  return fetch(url, {
    ...options,
    headers: { ...options.headers, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  })
}
