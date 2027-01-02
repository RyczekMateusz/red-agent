import { useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';
import { MarketClosed } from '../components/MarketClosed';

export const MarketScreen = () => {
  const navigate = useNavigate();
  return (
    <div className="h-full flex flex-col">
      <AppHeader title="Market" onBack={() => navigate({ to: '/' })} />
      <MarketClosed />
    </div>
  );
};
