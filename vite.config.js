import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

function getAssetVersion(relativePath, fallback) {
  const fullPath = resolve(process.cwd(), relativePath);
  if (!existsSync(fullPath)) return fallback;
  return createHash('sha256').update(readFileSync(fullPath)).digest('hex').slice(0, 10);
}

const resumeVersion = getAssetVersion('public/Anshika_Tiwari_Resume.pdf', '2026-12-19');
const resumePreviewVersion = getAssetVersion('public/resume-preview.png', '2026-12-19');

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_RESUME_VERSION': JSON.stringify(resumeVersion),
    'import.meta.env.VITE_RESUME_PREVIEW_VERSION': JSON.stringify(resumePreviewVersion),
  },
});
