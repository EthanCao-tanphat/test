import { useState } from 'react'
import './App.css'

const navItems = ['Mission', 'Initiatives', 'Journal', 'Operations', 'Talks']

const images = {
  hero:
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=85',
  reef:
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80',
  wave:
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=80',
  aerial:
    'https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&w=1400&q=80',
  plastic:
    'https://images.unsplash.com/photo-1618477462146-050d2767eac4?auto=format&fit=crop&w=1400&q=80',
  kelp:
    'https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=1400&q=80',
  coast:
    'https://images.unsplash.com/photo-1468581264429-2548ef9eb732?auto=format&fit=crop&w=1400&q=80',
  turtle:
    'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1400&q=80',
  cleanup:
    'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1400&q=80',
}

const initiatives = [
  {
    title: 'Future Materials',
    image: images.reef,
    text: 'Developing ocean-minded alternatives that move industries away from extractive, throwaway systems.',
  },
  {
    title: 'Art for Oceans',
    image: images.wave,
    text: 'Artists and cultural partners turn awareness into visible momentum for marine protection.',
  },
  {
    title: 'Clean Waves',
    image: images.cleanup,
    text: 'Recovered coastal waste becomes proof that design can fund cleanup, education and action.',
  },
  {
    title: 'Industry Partnerships',
    image: images.aerial,
    text: 'Brands, scientists and communities test new blueprints for responsible production.',
  },
  {
    title: 'Ocean School',
    image: images.turtle,
    text: 'Learning programs give young organizers practical tools for local environmental work.',
  },
  {
    title: 'Forests of the Sea',
    image: images.kelp,
    text: 'A focus on kelp, seagrass and coastal habitats that store carbon and shelter life.',
  },
  {
    title: 'Youth Uprise',
    image: images.coast,
    text: 'A growing network for young leaders who organize, learn, create and protect together.',
  },
  {
    title: 'Expedition Labs',
    image: images.hero,
    text: 'Field missions gather the stories, evidence and collaborations needed for urgent change.',
  },
]

const threats = [
  {
    title: 'Plastic Pollution',
    image: images.plastic,
    text: 'Single-use materials keep leaking into rivers, beaches, reefs and food chains.',
  },
  {
    title: 'Climate Pressure',
    image: images.wave,
    text: 'Heating seas reshape currents, weather patterns and the stability of coastal life.',
  },
  {
    title: 'Biodiversity Loss',
    image: images.turtle,
    text: 'Overuse and habitat damage reduce the living complexity that keeps oceans resilient.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Parley home">
          PARLEY
        </a>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
          <a href="#shop">Shop</a>
          <a className="engage-link" href="#engage">
            Engage
          </a>
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <main id="top">
        <section className="hero-section" aria-label="Ocean action">
          <img src={images.hero} alt="Aerial view of turquoise ocean meeting a white sand shoreline" />
          <div className="hero-copy">
            <p>For the oceans</p>
            <h1>Creativity in service of the sea</h1>
          </div>
        </section>

        <section className="mission-section" id="mission">
          <div className="section-kicker">Mission</div>
          <div className="mission-grid">
            <h2>Creators, scientists and leaders working across one shared blue future.</h2>
            <div className="mission-copy">
              <p>
                Parley is imagined here as a global collaboration platform for ocean protection:
                a place where culture, research, industry and community organizing meet.
              </p>
              <p>
                The work is direct: reduce harmful materials, intercept pollution, restore
                coastal ecosystems and make participation feel possible at every scale.
              </p>
            </div>
          </div>
        </section>

        <section className="feature-image-band">
          <img src={images.reef} alt="Diver moving through clear blue ocean water" />
        </section>

        <section className="initiatives-section" id="initiatives">
          <div className="section-heading">
            <p>Featured initiatives</p>
            <h2>What action looks like when many disciplines move together.</h2>
          </div>

          <div className="initiative-grid">
            {initiatives.map((initiative) => (
              <article className="initiative-card" key={initiative.title}>
                <img src={initiative.image} alt="" />
                <div>
                  <h3>{initiative.title}</h3>
                  <p>{initiative.text}</p>
                  <a href="#engage" aria-label={`Learn more about ${initiative.title}`}>
                    Explore
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="threats-section">
          <div className="threats-intro">
            <p>The threats</p>
            <h2>When ocean systems weaken, every living system feels it.</h2>
            <span>
              The crises are connected, so the response has to be connected too: material
              change, climate action and protection for the habitats where life begins.
            </span>
          </div>

          <div className="threat-grid">
            {threats.map((threat) => (
              <article className="threat-card" key={threat.title}>
                <img src={threat.image} alt="" />
                <div>
                  <h3>{threat.title}</h3>
                  <p>{threat.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="approach-section" id="operations">
          <div className="approach-copy">
            <p className="section-kicker">The approach</p>
            <h2>Build unlikely alliances, then turn ideas into field work.</h2>
            <p>
              Environmental change moves faster when artists, engineers, educators, policy
              makers, explorers and communities can work from the same table. This page keeps
              that editorial Parley-like stance: urgent, collaborative and visually led.
            </p>
          </div>
          <img src={images.coast} alt="Rocky coastline with deep blue water" />
        </section>

        <section className="strategy-section" id="talks">
          <div className="strategy-header">
            <p>The strategy</p>
            <h2>A simple framework for complex ocean work.</h2>
          </div>

          <div className="strategy-grid">
            <article>
              <span>A</span>
              <h3>Avoid</h3>
              <p>Reduce the materials and emissions that should never reach nature.</p>
            </article>
            <article>
              <span>I</span>
              <h3>Intercept</h3>
              <p>Capture waste and pollutants before they enter marine ecosystems.</p>
            </article>
            <article>
              <span>R</span>
              <h3>Redesign</h3>
              <p>Change products, processes and expectations at their source.</p>
            </article>
          </div>

          <a className="pledge-link" href="#engage">
            Take the pledge
          </a>
        </section>

        <section className="why-section" id="journal">
          <img src={images.kelp} alt="Sunlit underwater kelp forest" />
          <div>
            <p className="section-kicker">Why Parley</p>
            <h2>A parley is a conversation that can change the terms.</h2>
            <p>
              The concept is simple: bring opposing interests into dialogue, make the ocean the
              shared ground, and turn attention into commitments that can be measured.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="engage">
        <span className="footer-anchor" id="shop" aria-hidden="true"></span>
        <div>
          <a className="brand footer-brand" href="#top">
            PARLEY
          </a>
          <p>Every contribution supports ocean education, cleanup and creative action.</p>
        </div>
        <div className="footer-links">
          <a href="#mission">About</a>
          <a href="#initiatives">Engage</a>
          <a href="#journal">Press</a>
          <a href="#shop">Shop</a>
        </div>
        <a className="donate-button" href="#engage">
          Donate
        </a>
      </footer>
    </div>
  )
}

export default App
