function App() {
  return (
    <>
      <header>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="hero">
          <h1>Hi, I'm <span>Your Name</span></h1>
          <p>A developer who builds things for the web.</p>
        </section>

        <section id="about">
          <h2>About</h2>
        </section>

        <section id="projects">
          <h2>Projects</h2>
        </section>

        <section id="skills">
          <h2>Skills</h2>
        </section>

        <section id="contact">
          <h2>Contact</h2>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Your Name</p>
      </footer>
    </>
  )
}

export default App
