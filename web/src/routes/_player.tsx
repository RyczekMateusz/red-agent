import { createFileRoute } from '@tanstack/react-router';
import { RequireCharacter } from '../components/RequireCharacter';

export const Route = createFileRoute('/_player')({
  component: RequireCharacter,
});
