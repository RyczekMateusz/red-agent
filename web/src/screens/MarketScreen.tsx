import { useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';

export const MarketScreen = () => {
  const navigate = useNavigate();
  return (
    <div>
      <AppHeader title="Market" onBack={() => navigate({ to: '/' })} />
    </div>
  );
};
