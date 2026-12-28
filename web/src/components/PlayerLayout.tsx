import { Outlet } from '@tanstack/react-router';
import { BottomNav } from './BottomNav';

export const PlayerLayout = () => {
  return (
    <div className="h-dvh flex flex-col">
      <div className="flex-1 min-h-0 overflow-y-auto">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
};
