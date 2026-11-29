const BACKEND = import.meta.env.VITE_API_BACKEND ?? 'fiber'

const kontrak = {
  fiber: {
    baseURL: import.meta.env.VITE_API_FIBER,
    fieldKataSandi: 'kata_sandi',
    kunciHalaman: 'halaman',
    kunciTotalHalaman: 'total_halaman',
  },
  laravel: {
    baseURL: import.meta.env.VITE_API_LARAVEL,
    fieldKataSandi: 'password',
    kunciHalaman: 'current_page',
    kunciTotalHalaman: 'last_page',
  },
}

export default kontrak[BACKEND]
