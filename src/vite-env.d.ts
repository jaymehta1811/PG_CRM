/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_NAME: string
  readonly VITE_AUTH_TOKEN_KEY: string
  readonly VITE_ENABLE_LOGS: string
  readonly VITE_DEFAULT_TIMEOUT: string
  readonly VITE_USE_MOCK: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
