import { useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';
import { useQuery } from '@tanstack/react-query';
import { characterQuery } from '../queries/characters';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';

export const CharacterScreen = () => {
  const navigate = useNavigate();
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: characterData } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
    enabled: false,
  });

  return (
    <div>
      <AppHeader
        title={characterData!.name}
        onBack={() => navigate({ to: '/' })}
      />
    </div>
  );
};
