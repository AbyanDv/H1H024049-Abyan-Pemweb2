import klien from './klien'
import kontrak from './konfigurasi'

export async function ambilDaftarMahasiswa(parameter) {
  const respons = await klien.get('/mahasiswa', { params: parameter })
  const hasil = respons.data

  if (hasil.meta) {
    hasil.meta = {
      ...hasil.meta,
      halaman: hasil.meta[kontrak.kunciHalaman],
      total_halaman: hasil.meta[kontrak.kunciTotalHalaman],
    }
  }

  return hasil
}

export async function ambilDetailMahasiswa(id) {
  const respons = await klien.get(`/mahasiswa/${id}`)

  return respons.data
}

export async function simpanMahasiswa(data) {
  const respons = await klien.post('/mahasiswa', data)

  return respons.data
}

export async function hapusMahasiswa(id) {
  const respons = await klien.delete(`/mahasiswa/${id}`)

  return respons.data
}
