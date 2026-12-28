import { useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';

export const BackpackScreen = () => {
  const navigate = useNavigate();
  return (
    <div>
      <AppHeader title="Backpack" onBack={() => navigate({ to: '/' })} />
    </div>
  );
};
