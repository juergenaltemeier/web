'use client';

import { GameContainer } from './game/GameContainer';
import { WinnerScreen } from './game/WinnerScreen';
import { LeaderboardModal } from './menu/LeaderboardModal';
import { Menu } from './menu/Menu';
import { useGameEngine } from '../hooks/useGameEngine';

export function NeonRallyApp() {
  useGameEngine();

  return (
    <>
      <Menu />
      <LeaderboardModal />
      <GameContainer />
      <WinnerScreen />
    </>
  );
}
