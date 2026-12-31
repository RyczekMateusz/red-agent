import { Dialog } from './Dialog';
import { Button } from './Button';
import { useNavigate } from '@tanstack/react-router';

type MainMenuProps = {
  open: boolean;
  onClose: () => void;
};

export const MainMenu = ({ open, onClose }: MainMenuProps) => {
  const navigate = useNavigate();
  return (
    <Dialog title="Menu" open={open} onClose={onClose}>
      <Button
        variant="light"
        size="lg"
        onClick={() => navigate({ to: '/select-character' })}
      >
        Zmień postać
      </Button>
    </Dialog>
  );
};
