import { createFileRoute } from '@tanstack/react-router';
import { PlayerLayout } from '../../components/PlayerLayout';

export const Route = createFileRoute('/_player/_tabs')({
  component: PlayerLayout,
});
