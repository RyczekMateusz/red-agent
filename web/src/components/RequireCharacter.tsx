import { useQuery } from '@tanstack/react-query';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { characterQuery } from '../queries/characters';
import { useEffect } from 'react';
import { Navigate, Outlet } from '@tanstack/react-router';
import { StateMessage } from './StateMessage';

export const RequireCharacter = () => {
  const { selectedCharacterId, removeSelectedCharacter } =
    useSelectedCharacter();
  const {
    data: characterData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
    enabled: !!selectedCharacterId,
  });

  useEffect(() => {
    if (error?.message.includes('404')) removeSelectedCharacter();
  }, [error, removeSelectedCharacter]);

  if (!selectedCharacterId) {
    return <Navigate to="/select-character" replace />;
  }

  if (isLoading) {
    return <StateMessage kind="loading" title="Loading character data..." />;
  }

  if (!characterData) {
    return (
      <StateMessage
        kind="error"
        title="Failed to load character data"
        action="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  return <Outlet />;
};
