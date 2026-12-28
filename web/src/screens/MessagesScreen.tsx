import { useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';

export const MessageScreen = () => {
  const navigate = useNavigate();
  return (
    <div>
      <AppHeader title="Messages" onBack={() => navigate({ to: '/' })} />
    </div>
  );
};
