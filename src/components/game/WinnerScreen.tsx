export function WinnerScreen() {
  return (
    <div id="winner-screen" className="hidden">
      <h2>Game Over!</h2>
      <p id="winner">Winner: Player 1</p>
      <input type="text" id="name-input" placeholder="Enter your name" />
      <button id="submit-name">Submit Name</button>
      <div id="leaderboard">
        <h3>Leaderboard</h3>
        <ul id="winner-leaderboard-list" />
      </div>
    </div>
  );
}
