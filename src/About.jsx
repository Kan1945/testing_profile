const bio = [
  'Saya mahasiswa yang tertarik pada pengembangan web, terutama membuat tampilan yang rapi dan mudah dipakai.',
  'Saat ini saya sedang mendalami React: memecah halaman menjadi komponen, mengelola data, dan menampilkannya dengan JSX.',
]

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git & GitHub', 'Vite','CorelDRAW','FIGMA','Canva',]

function About() {
  return (
    <section className="wrap about" aria-labelledby="judul-about">
      <div>
        <h2 id="judul-about">Tentang saya</h2>
        {bio.map((paragraf) => (
          <p key={paragraf}>{paragraf}</p>
        ))}
      </div>

      <div>
        <h2>Skills ({skills.length})</h2>
        <ul className="skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
