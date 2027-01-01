/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MUSIC_SYNC_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
