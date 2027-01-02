import { Outlet, useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';
import { useMutation, useQuery } from '@tanstack/react-query';
import { characterMutations, characterQuery } from '../queries/characters';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { groupItems } from '../lib/groupItems';
import { BackpackItem } from '../components/BackpackItem';
import { StateMessage } from '../components/StateMessage';
import { Notice } from '../components/Notice';

export const BackpackScreen = () => {
  const navigate = useNavigate();
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: characterData } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
  });
  const {
    data: ownedItems,
    isLoading,
    isError,
    isSuccess,
    refetch,
  } = useQuery({
    ...characterQuery.getById(selectedCharacterId!)._ctx.items,
  });
  const {
    mutate,
    isPending,
    isError: isShootError,
    variables,
  } = useMutation({
    ...characterMutations.changeAmmo,
  });

  return (
    <div className="h-full flex flex-col">
      <AppHeader
        title="Plecak"
        onBack={() => navigate({ to: '/' })}
        rightText={`${characterData?.money} ed`}
      />
      {isShootError && (
        <Notice className="shrink-0">Nie zapisano. Spróbuj jeszcze raz.</Notice>
      )}
      {isLoading && <StateMessage kind="loading" title="Wczytywanie..." />}
      {isError && (
        <StateMessage
          kind="error"
          title="Błąd ładowania"
          action="Spróbuj ponownie"
          onAction={() => refetch()}
        />
      )}
      {isSuccess && ownedItems.length === 0 && (
        <StateMessage
          title="Plecak jest pusty"
          text="Trafią tu rzeczy z targu i od MG."
        />
      )}
      {isSuccess && ownedItems.length > 0 && (
        <div className="flex-1 min-h-0 overflow-y-auto px-1 pb-1 flex flex-col gap-1">
          {groupItems(ownedItems).map(({ title, ownedItems }) => (
            <section className="flex flex-col gap-1" key={title}>
              <h2 className="px-3 pt-2 pb-1 font-display text-title-sm">
                {title}
              </h2>
              {ownedItems.map((ownedItem) => (
                <BackpackItem
                  ownedItem={ownedItem}
                  key={ownedItem.id}
                  onShoot={() =>
                    mutate({
                      characterId: selectedCharacterId!,
                      ownedItemId: ownedItem.id,
                      action: -1,
                    })
                  }
                  pending={isPending && variables.ownedItemId === ownedItem.id}
                />
              ))}
            </section>
          ))}
        </div>
      )}
      <Outlet />
    </div>
  );
};
