import { createFileRoute } from '@tanstack/react-router';
import { CharacterScreen } from '../../../screens/CharacterScreen';

export const Route = createFileRoute('/_player/_tabs/character')({
  component: CharacterScreen,
});
