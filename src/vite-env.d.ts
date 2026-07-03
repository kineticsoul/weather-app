/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_WEATHERSTACK_KEY?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}


