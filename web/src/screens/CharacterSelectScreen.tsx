import { useQuery } from '@tanstack/react-query';
import { characterQuery } from '../queries/characters';
import { CharacterItem } from '../components/CharacterItem';
import { StateMessage } from '../components/StateMessage';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';

export const CharacterSelectScreen = () => {
  const { saveCharacterInStorage, selectedCharacterId } =
    useSelectedCharacter();
  const navigate = useNavigate();
  const {
    data: characters = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    ...characterQuery.list,
  });

  const onSelect = (id: number) => {
    saveCharacterInStorage(id);
    void navigate({ to: '/', replace: true });
  };

  if (isLoading || characters.length === 0 || error) {
    return (
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-surface-body ">
        {isLoading && <StateMessage title="Loading" kind="loading" />}
        {!isLoading && !error && (
          <StateMessage title="No characters available" kind="empty" />
        )}
        {error && (
          <StateMessage
            title="Failed to load characters"
            kind="error"
            action="Retry"
            onAction={() => {
              void refetch();
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-y-auto flex flex-col bg-surface-body text-primary font-sans text-body">
      {selectedCharacterId ? (
        <AppHeader title="Zmień postać" onBack={() => navigate({ to: '/' })} />
      ) : (
        <span className="px-5 pt-10 pb-6 bg-surface-well font-display text-title-xl">
          Select your character:
        </span>
      )}
      {characters.map((character) => (
        <CharacterItem
          key={character.id}
          character={character}
          onClick={() => onSelect(character.id)}
          active={character.id === selectedCharacterId}
        />
      ))}
    </div>
  );
};
