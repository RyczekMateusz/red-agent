import { useQuery } from '@tanstack/react-query';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { characterQuery } from '../queries/characters';
import { StateMessage } from '../components/StateMessage';
import { useEffect } from 'react';
import { Navigate } from '@tanstack/react-router';

export const HomeScreen = () => {
  const { selectedCharacterId, removeSelectedCharacter } =
    useSelectedCharacter();
  const {
    data: characterData,
    isLoading,
    error,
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
    return <StateMessage kind="error" title="Failed to load character data" />;
  }

  return <div>{characterData?.name}</div>;
};
