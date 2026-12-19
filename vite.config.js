import { defineConfig } from 'vite'
// Build produksi wajib menunjuk API CMS produksi; jangan diam-diam memakai staging.
export default defineConfig(({ command }) => {
  if (command === 'build' && !process.env.VITE_CMS_API_URL) {
    throw new Error('VITE_CMS_API_URL wajib diisi saat build (alamat API publik CMS FIMO).')
  }
  return {}
})
