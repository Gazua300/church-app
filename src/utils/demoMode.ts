import axios from 'axios'

export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true'

export const DEMO_MESSAGE =
  'Esta é uma demonstração do aplicativo real. Os dados exibidos são fictícios e nenhuma alteração pode ser salva.'

if (DEMO_MODE) {
  axios.interceptors.request.use((config) => {
    const method = (config.method || 'get').toLowerCase()
    const url = config.url || ''

    if (method !== 'get' && !url.endsWith('/login')) {
      return Promise.reject({
        response: { status: 403, data: DEMO_MESSAGE },
        message: DEMO_MESSAGE,
      })
    }

    return config
  })
}