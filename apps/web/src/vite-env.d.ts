/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Base URL of the Verbalyx API including its version prefix, e.g.
   * `http://localhost:5080/api/v1`. Unset means local-only mode: learning
   * and progress work fully on-device and accounts are unavailable.
   */
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
