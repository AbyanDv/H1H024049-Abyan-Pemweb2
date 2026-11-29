import klien from './klien'

export async function ambilProgramStudi() {
  const respons = await klien.get('/program-studi')

  return respons.data
}
