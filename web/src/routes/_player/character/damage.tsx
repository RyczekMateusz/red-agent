import { createFileRoute } from '@tanstack/react-router';
import { DamageScreen } from '../../../screens/DamageScreen';

export const Route = createFileRoute('/_player/character/damage')({
  component: DamageScreen,
});
