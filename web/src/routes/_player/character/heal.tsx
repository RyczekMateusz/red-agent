import { createFileRoute } from '@tanstack/react-router';
import { HealScreen } from '../../../screens/HealScreen';

export const Route = createFileRoute('/_player/character/heal')({
  component: HealScreen,
});
