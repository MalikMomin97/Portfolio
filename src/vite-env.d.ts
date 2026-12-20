/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional JSON form endpoint for the contact form (Formspree, Web3Forms, …). */
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
