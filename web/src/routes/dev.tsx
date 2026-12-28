import { createFileRoute, redirect } from '@tanstack/react-router';
import { DevPage } from '../dev/DevPage';

export const Route = createFileRoute('/dev')({
  beforeLoad: () => {
    if (!import.meta.env.DEV) throw redirect({ to: '/' });
  },
  component: DevPage,
});
