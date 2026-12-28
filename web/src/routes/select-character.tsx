import { createFileRoute } from '@tanstack/react-router';
import { CharacterSelectScreen } from '../screens/CharacterSelectScreen';

export const Route = createFileRoute('/select-character')({
  component: CharacterSelectScreen,
});
