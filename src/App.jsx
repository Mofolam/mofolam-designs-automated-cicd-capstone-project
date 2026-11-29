
import './App.css'

const fabrics = [
  {
    name: 'Ankara',
    description: 'Beautiful African prints for every occasion.',
    image:
      'https://images.unsplash.com/photo-1605763240000-7e93b172d754?w=800',
    tag: 'Our signature collection',
  },
  {
    name: 'Adire',
    description: 'Traditional artistry with a contemporary feel.',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    tag: 'African heritage',
  },
  {
    name: 'Lace',
    description: 'Elegant fabrics for your special moments.',
    image:
      'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800',
    tag: 'Timeless elegance',
  },
]

function App() {
  return (
    <div className="website">
      <div className="announcement">
        Distinctive Fabrics. Endless Possibilities.
      </div>

      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-name">Mofolam</span>
          <span className="brand-subtitle">DESIGNS</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#fabrics">Fabrics</a>
          <a href="#ready-to-wear">Ready-to-Wear</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="https://wa.me/2348168235316"
          className="nav-button"
          target="_blank"
          rel="noreferrer"
        >
          Shop With Us
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO MOFOLAM DESIGNS</span>

            <h1>
              Made to
              <br />
              <span>Stand Out.</span>
            </h1>

            <p>
              Discover distinctive African fabrics and thoughtfully
              curated fashion pieces that celebrate individuality,
              creativity and timeless style.
            </p>

            <div className="hero-actions">
              <a href="#fabrics" className="primary-button">
                Explore Fabrics
              </a>

              <a href="#about" className="secondary-button">
                Discover Our Story
              </a>
            </div>

            <div className="hero-note">
              <span>✦</span> Distinctive Fabrics. Endless Possibilities.
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200"
              alt="Contemporary fashion inspiration"
            />
            <div className="image-caption">
              <span>THE MOFOLAM EXPERIENCE</span>
              <strong>Style with distinction.</strong>
            </div>
          </div>
        </section>

        <section className="intro-section" id="about">
          <span className="eyebrow">OUR WORLD</span>
          <h2>
            A celebration of <span>African style.</span>
          </h2>
          <p>
            At Mofolam Designs, we bring together distinctive fabrics
            and fashion inspiration for people who appreciate quality,
            beauty and individuality.
          </p>
        </section>

        <section className="collection-section" id="fabrics">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE OUR COLLECTIONS</span>
              <h2>Fabrics worth discovering.</h2>
            </div>

            <a
              href="https://wa.me/2348168235316"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Enquire about fabrics →
            </a>
          </div>

          <div className="fabric-grid">
            {fabrics.map((fabric) => (
              <article className="fabric-card" key={fabric.name}>
                <div className="fabric-image">
                  <img src={fabric.image} alt={fabric.name} />
                  <span>{fabric.tag}</span>
                </div>

                <div className="fabric-info">
                  <h3>{fabric.name}</h3>
                  <p>{fabric.description}</p>
                  <a
                    href="https://wa.me/2348168235316"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Enquire Now →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ready-section" id="ready-to-wear">
          <div className="ready-content">
            <span className="eyebrow">MOFOLAM READY-TO-WEAR</span>
            <h2>
              Express yourself
              <br />
              through <span>fashion.</span>
            </h2>
            <p>
              Explore fashion pieces designed to make every appearance
              memorable.
            </p>
            <a
              href="https://wa.me/2348168235316"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Explore Our Styles
            </a>
          </div>

          <div className="ready-image">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000"
              alt="Contemporary ready-to-wear fashion"
            />
          </div>
        </section>

        <section className="contact-section" id="contact">
          <span className="eyebrow">LET'S CONNECT</span>
          <h2>Find something distinctive.</h2>
          <p>
            Have a question or looking for a particular fabric?
            We would love to hear from you.
          </p>

          <a
            href="https://wa.me/2348168235316"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            Chat With Us on WhatsApp
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-name">Mofolam</span>
          <span className="brand-subtitle">DESIGNS</span>
        </a>

        <p>Made to Stand Out.</p>

        <a href="https://www.mofolamdesigns.com.ng">
          www.mofolamdesigns.com.ng
        </a>

        <span className="copyright">
          © {new Date().getFullYear()} Mofolam Designs. All rights reserved.
        </span>
      </footer>
    </div>
  )
}

export default App
