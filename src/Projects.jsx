import p1 from './assets/p1.png'
import p2 from './assets/p2.png'
import p3 from './assets/p3.png'
import p4 from './assets/p4.png'

const projects = [
  {
    id: 1,
    judul: 'Website Toko Online',
    deskripsi: 'Halaman web untuk eksportir tanaman hias tropis, berisi profil usaha dan katalog tanaman dengan pencarian.',
    teknologi: ['Desain web'],
    gambar: p1,
    selesai: true,
  },
  {
    id: 2,
    judul: 'Aplikasi Pemilihan Kandidat',
    deskripsi: 'Rancangan tampilan aplikasi voting: kode room, pilih kandidat, serta verifikasi identitas dan wajah.',
    teknologi: ['UI design'],
    gambar: p2,
    selesai: true,
  },
  {
    id: 3,
    judul: 'Carousel Kebebasan Berekspresi',
    deskripsi: 'Konten carousel tentang kebebasan berekspresi di era digital dan UU ITE.',
    teknologi: ['Desain konten'],
    gambar: p3,
    selesai: true,
  },
  {
    id: 4,
    judul: 'Halaman Profil',
    deskripsi: 'Halaman profil pribadi yang disusun dari komponen React terpisah.',
    teknologi: ['React', 'Vite', 'CSS'],
    gambar: p4,
    selesai: true,
  },
]

function Projects() {
  const jumlahSelesai = projects.filter((p) => p.selesai).length

  return (
    <section className="projects" aria-labelledby="judul-projects">
      <div className="wrap">
        <h2 id="judul-projects">Proyek</h2>
        <p>
          {jumlahSelesai} dari {projects.length} proyek sudah selesai.
        </p>

        <ul className="daftar-proyek">
          {projects.map((proyek) => (
            <li key={proyek.id} className="proyek">
              {/* Gambar hanya tampil kalau ada. Klik untuk memperbesar */}
              {proyek.gambar && (
                <a className="gambar-proyek" href={proyek.gambar} target="_blank" rel="noreferrer">
                  <img src={proyek.gambar} alt={`Tampilan ${proyek.judul}`} />
                </a>
              )}

              <div className="info-proyek">
                <div>
                  <h3>{proyek.judul}</h3>
                  <p>{proyek.deskripsi}</p>
                  <p className="teknologi">{proyek.teknologi.join(', ')}</p>
                </div>

                {/* Conditional rendering dengan ternary */}
                <span className={proyek.selesai ? 'label selesai' : 'label proses'}>
                  {proyek.selesai ? 'Selesai' : 'Dikerjakan'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Projects
