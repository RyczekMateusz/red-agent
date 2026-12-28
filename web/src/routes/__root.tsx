import { createRootRoute, Navigate } from '@tanstack/react-router';

export const Route = createRootRoute({
  notFoundComponent: () => <Navigate to="/" replace />,
});
