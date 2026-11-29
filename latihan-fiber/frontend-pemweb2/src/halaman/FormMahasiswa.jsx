import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { simpanMahasiswa } from '../api/layananMahasiswa'
import { ambilProgramStudi } from '../api/layananProgramStudi'

export default function FormMahasiswa() {
  const [prodi, setProdi] = useState([])
  const [form, setForm] = useState({
    program_studi_id: '',
    nim: '',
    nama: '',
    email: '',
    angkatan: '',
    ipk: '',
  })
  const [galatValidasi, setGalatValidasi] = useState([])
  const [pesanGalat, setPesanGalat] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)

  const navigasi = useNavigate()

  useEffect(() => {
    async function muatProdi() {
      try {
        const hasil = await ambilProgramStudi()

        setProdi(hasil.data)
      } catch (galat) {
        setPesanGalat('Gagal memuat program studi')
      }
    }

    muatProdi()
  }, [])

  function ubah(peristiwa) {
    setForm({ ...form, [peristiwa.target.name]: peristiwa.target.value })
  }

  async function kirim(peristiwa) {
    peristiwa.preventDefault()

    setGalatValidasi([])
    setPesanGalat('')
    setSedangMemuat(true)

    const data = {
      program_studi_id: Number(form.program_studi_id),
      nim: form.nim,
      nama: form.nama,
      email: form.email,
      angkatan: Number(form.angkatan),
      ipk: Number(form.ipk),
    }

    try {
      await simpanMahasiswa(data)

      navigasi('/mahasiswa')
    } catch (galat) {
      const respons = galat.response

      if (respons && respons.data) {
        if (respons.data.galat) {
          setGalatValidasi(respons.data.galat)
        } else if (respons.data.pesan) {
          setPesanGalat(respons.data.pesan)
        } else {
          setPesanGalat('Data yang dikirim tidak valid')
        }
      } else {
        setPesanGalat('Tidak dapat menghubungi server')
      }
    } finally {
      setSedangMemuat(false)
    }
  }

  return (
    <div style={{ maxWidth: 480 }}>
      <h1>Tambah Mahasiswa</h1>

      {pesanGalat && <p style={{ color: 'crimson' }}>{pesanGalat}</p>}

      {galatValidasi.length > 0 && (
        <ul style={{ color: 'crimson' }}>
          {galatValidasi.map((galat) => (
            <li key={galat.field}>
              {galat.field}: {galat.pesan}
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={kirim}>
        <label htmlFor="program_studi_id">Program Studi</label>
        <select
          id="program_studi_id"
          name="program_studi_id"
          value={form.program_studi_id}
          onChange={ubah}
          required
        >
          <option value="">Pilih program studi</option>
          {prodi.map((item) => (
            <option key={item.id} value={item.id}>
              {item.kode} - {item.nama}
            </option>
          ))}
        </select>

        <label htmlFor="nim">NIM</label>
        <input id="nim" name="nim" value={form.nim} onChange={ubah} required />

        <label htmlFor="nama">Nama</label>
        <input id="nama" name="nama" value={form.nama} onChange={ubah} required />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={ubah}
          required
        />

        <label htmlFor="angkatan">Angkatan</label>
        <input
          id="angkatan"
          name="angkatan"
          type="number"
          value={form.angkatan}
          onChange={ubah}
          required
        />

        <label htmlFor="ipk">IPK</label>
        <input
          id="ipk"
          name="ipk"
          type="number"
          step="0.01"
          min="0"
          max="4"
          value={form.ipk}
          onChange={ubah}
          required
        />

        <button type="submit" disabled={sedangMemuat}>
          {sedangMemuat ? 'Menyimpan' : 'Simpan'}
        </button>
      </form>
    </div>
  )
}
