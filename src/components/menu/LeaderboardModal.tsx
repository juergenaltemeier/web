export function LeaderboardModal() {
  return (
    <div id="leaderboard-modal" className="hidden">
      <div className="leaderboard-card">
        <div className="leaderboard-header">
          <h2>Galaxy Records</h2>
          <button id="leaderboard-back" className="ghost-button">
            Back
          </button>
        </div>
        <ul id="leaderboard-list" className="leaderboard-entries" />
      </div>
    </div>
  );
}
