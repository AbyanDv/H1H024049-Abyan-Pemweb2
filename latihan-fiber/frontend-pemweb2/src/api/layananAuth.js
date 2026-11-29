import klien from './klien'
import kontrak from './konfigurasi'

export async function login(email, kataSandi) {
  const body = { email: email }
  body[kontrak.fieldKataSandi] = kataSandi

  const respons = await klien.post('/auth/login', body)

  return respons.data
}

export async function ambilProfil() {
  const respons = await klien.get('/auth/profil')

  return respons.data
}

export async function logout() {
  const respons = await klien.post('/auth/logout')

  return respons.data
}
