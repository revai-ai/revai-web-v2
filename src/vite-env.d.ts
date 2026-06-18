/// <reference types="vite/client" />

// Type hints for the Vite-inlined Vapi config. This project is plain JS (no
// tsconfig), so this file is documentation/editor-hint only — it is not compiled.
interface ImportMetaEnv {
  readonly VITE_VAPI_PUBLIC_KEY: string;
  // Multilingual setup: one assistant per language, picked by the active locale.
  readonly VITE_VAPI_ASSISTANT_ID_CS: string;
  readonly VITE_VAPI_ASSISTANT_ID_EN: string;
  // Optional single-assistant fallback if the per-language IDs aren't set.
  readonly VITE_VAPI_ASSISTANT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
