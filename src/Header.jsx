import foto from './assets/pp.jpeg'

// Ganti data di bawah ini dengan data kamu
const profil = {
  nama: 'Muhammad Arkan Zaky',
  tagline: 'Mahasiswa Sistem Informasi yang sedikit tertarik dengan desain',
  nim: '2500016018',
  email: '2500016018@webmail.ad.ac.id',
  terbukaMagang: true,
}

function Header() {
  const jam = new Date().getHours()

  let sapaan = 'Selamat malam'
  if (jam >= 4 && jam < 11) sapaan = 'Selamat pagi'
  else if (jam >= 11 && jam < 15) sapaan = 'Selamat siang'
  else if (jam >= 15 && jam < 18) sapaan = 'Selamat sore'

  return (
    <header className="header">
      <div className="wrap header-isi">
        <div>
          <p className="sapaan">{sapaan}, saya</p>
          <h1>{profil.nama}</h1>
          <p className="tagline">{profil.tagline}</p>

          {/* Conditional rendering dengan && */}
          {profil.terbukaMagang && (
            <p className="status">Terbuka untuk kesempatan magang</p>
          )}

          <a
            className="tombol"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profil.email}`}
            target="_blank"
            rel="noreferrer"
          >
            Kirim email
          </a>
        </div>

        <figure className="kartu-id">
          <img src={foto} alt={`Foto ${profil.nama}`} width="240" height="280" />
          <figcaption>
            <strong>{profil.nama}</strong>
            <span>NIM {profil.nim}</span>
          </figcaption>
        </figure>
      </div>
    </header>
  )
}

export default Header
