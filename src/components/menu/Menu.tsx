const CONTROL_ITEMS = [
  {
    key: 'p1-vertical',
    label: 'Player One thrust',
    keys: ['W', 'S'],
  },
  {
    key: 'p1-drift',
    label: 'Player One drift & dash',
    keys: ['A', 'D'],
  },
  {
    key: 'p2-vertical',
    label: 'Player Two thrusters',
    keys: ['arrow-up', 'arrow-down'],
    icon: true,
  },
  {
    key: 'p2-drift',
    label: 'Player Two drift & dash',
    keys: ['arrow-left', 'arrow-right'],
    icon: true,
  },
];

const MENU_STEPS = [
  'Choose a difficulty flight plan.',
  'Dial in the control room mix.',
  'Review the rally controls & hazards.',
  'Hit <strong>Start Match</strong> when your crew is ready.',
];

const HERO_STATS = [
  { label: 'Power-ups armed', value: '12+' },
  { label: 'Hazards live', value: 'Dynamic field' },
  { label: 'Campaign', value: 'Ladder incoming' },
];

export function Menu() {
  return (
    <div id="main-menu">
      <main className="menu-shell">
        <MenuHero />
        <MenuHighlights />
        <ControlsSection />
        <MenuFooter />
      </main>
    </div>
  );
}

function MenuHero() {
  return (
    <section className="menu-hero">
      <div className="menu-hero__copy">
        <span className="menu-hero__badge">Season 07 Update</span>
        <h1>Neon Rally Pong</h1>
        <p className="menu-hero__subtitle">
          Zero-gravity rallies for two daring pilots. Launch instantly on one keyboard or prep for
          the forthcoming online ladder.
        </p>
        <div className="menu-hero__cta">
          <button id="start-game">Start Match</button>
          <button id="open-leaderboard" className="ghost-button">
            View Leaderboard
          </button>
        </div>
        <div className="menu-hero__stats">
          {HERO_STATS.map(stat => (
            <div className="hero-stat" key={stat.label}>
              <span className="hero-stat__label">{stat.label}</span>
              <span className="hero-stat__value">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="menu-hero__visual">
        <div className="menu-preview">
          <div className="menu-preview__header">
            <span className="menu-preview__pill">Flight Checklist</span>
            <span className="menu-preview__status">Systems Nominal</span>
          </div>
          <ol className="menu-preview__steps">
            {MENU_STEPS.map((step, index) => (
              <li key={index} dangerouslySetInnerHTML={{ __html: step }} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function MenuHighlights() {
  return (
    <section className="menu-highlights">
      <article className="menu-card">
        <h2>Launch Briefing</h2>
        <ol
          className="menu-steps"
          dangerouslySetInnerHTML={{ __html: MENU_STEPS.map(step => `<li>${step}</li>`).join('') }}
        />
      </article>

      <article className="menu-card menu-card--accent">
        <h2>Difficulty</h2>
        <label className="select-label" htmlFor="difficulty-select">
          Flight plan
        </label>
        <select id="difficulty-select" defaultValue="rookie">
          <option value="rookie">Rookie Cadet</option>
          <option value="veteran">Veteran Pilot</option>
          <option value="legend">Legend Commander</option>
        </select>
        <p className="difficulty-note" id="difficulty-note">
          Balanced drift lanes with relaxed events.
        </p>
      </article>

      <article className="menu-card">
        <h2>Sound Check</h2>
        <label htmlFor="volume-slider">Control Room Mix</label>
        <input type="range" id="volume-slider" min="0" max="100" defaultValue="60" />
        <p className="volume-hint">Adjust again mid-match from the HUD.</p>
      </article>
    </section>
  );
}

function ControlsSection() {
  return (
    <section className="menu-controls">
      <header className="menu-controls__header">
        <h2>Cockpit Controls</h2>
        <p>
          Local play uses a shared keyboard. Rally online soon with per-pilot remapping and latency
          filters.
        </p>
      </header>
      <div className="controls-grid">
        {CONTROL_ITEMS.map(item => (
          <div className="control-item" key={item.key}>
            <div className="keycaps">
              {item.keys.map(key => (
                <span key={key} className={item.icon ? `keycap icon ${key}` : 'keycap'}>
                  {item.icon ? undefined : key}
                </span>
              ))}
            </div>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function MenuFooter() {
  return (
    <footer className="menu-footer">
      <div className="menu-footer__note">
        <h3>Multiplayer Flight Plan</h3>
        <p>
          Private lobbies and matchmaking are in final approach. We&apos;re wiring the Fastify
          realtime service so both pilots share an authoritative simulation with the same arena
          scale you enjoy locally.
        </p>
      </div>
      <div className="menu-footer__cta">
        <p>Follow the project notes in GEMINI.md to stay aligned with incoming features.</p>
      </div>
    </footer>
  );
}
