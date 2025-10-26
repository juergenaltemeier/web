export function GameContainer() {
  return (
    <div id="game-container" className="hidden arena-shell">
      <div className="arena-stage">
        <div className="arena-stage__frame">
          <div className="arena-surface" id="arena-surface">
            <div id="arena-background" className="arena-background" />
            <canvas id="game-canvas" />

            <div id="countdown" className="hidden">
              3
            </div>
            <div id="effect-card" className="hidden">
              <div className="effect-art" id="effect-art" />
              <div className="effect-text">
                <h3 id="effect-name" />
                <p id="effect-description" />
                <div className="effect-status">
                  <span id="effect-timer">0.0s</span>
                  <div className="effect-progress">
                    <div id="effect-progress-bar" />
                  </div>
                </div>
              </div>
            </div>

            <div id="bonus-indicator" className="hidden">
              Bonus inbound!
            </div>
          </div>
        </div>

        <div id="hud" className="hud-band">
          <PlayerPanel
            playerId="p1"
            label="Pilot One"
            scoreId="score1"
            iconFill="#34d399"
            align="left"
          />

          <div className="hud-center">
            <div id="difficulty-badge" className="difficulty-badge marquee">
              Rookie Cadet
            </div>
            <div className="hud-meta">
              <div id="timer" className="timer marquee">
                00:00
              </div>
              <button id="hud-leaderboard" className="ghost-button">
                Leaderboard
              </button>
            </div>
            <div className="hud-audio marquee">
              <label htmlFor="hud-volume-slider">Sound</label>
              <input type="range" id="hud-volume-slider" min="0" max="100" defaultValue="60" />
            </div>
          </div>

          <PlayerPanel
            playerId="p2"
            label="Pilot Two"
            scoreId="score2"
            iconFill="#f472b6"
            align="right"
          />
        </div>
      </div>

      <div className="arena-marquee">
        <span className="arena-marquee__text">
          {/* // Neon Rally Systems Online // Awaiting Launch Codes // Power-Up Events Streaming Live // */}
        </span>
      </div>
    </div>
  );
}

function PlayerPanel({
  playerId,
  label,
  scoreId,
  iconFill,
  align,
}: {
  playerId: string;
  label: string;
  scoreId: string;
  iconFill: string;
  align: 'left' | 'right';
}) {
  const stats = [
    { label: 'Hits', defaultValue: '00' },
    { label: 'Power', defaultValue: '00' },
    { label: 'Saves', defaultValue: '00' },
    { label: 'Bonus', defaultValue: '00' },
  ];

  return (
    <div className={`player-panel marquee player-panel--${align}`} data-player={playerId}>
      <div className="player-panel__inner">
        <div className="player-icon">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path d="M32 6a14 14 0 1 1 0 28A14 14 0 0 1 32 6Z" fill={iconFill} />
            <path
              d="M12 56c0-11 9-20 20-20s20 9 20 20"
              stroke={iconFill}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="player-details">
          <div className="score-wrap">
            <span className="player-label">{label}</span>
            <span className="score-value" id={scoreId}>
              0
            </span>
          </div>
          <ul className="player-stats">
            {stats.map((stat) => (
              <li className="stat-line" key={`${playerId}-${stat.label.toLowerCase()}`}>
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.defaultValue}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
