import { useMutation, useQuery } from '@tanstack/react-query';
import { Navigate, useNavigate, useParams } from '@tanstack/react-router';
import { ItemCard } from '../components/ItemCard';
import { characterMutations, characterQuery } from '../queries/characters';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { Stat } from '../components/Stat';
import { Button } from '../components/Button';
import { Notice } from '../components/Notice';
import { waitsForInstall } from '../lib/cyberware';

export const BackpackItemScreen = () => {
  const navigate = useNavigate();
  const { ownedItemId } = useParams({
    from: '/_player/_tabs/backpack/$ownedItemId',
  });
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: ownedItems } = useQuery({
    ...characterQuery.getById(selectedCharacterId!)._ctx.items,
  });

  const { mutate, isPending, isError } = useMutation({
    ...characterMutations.changeAmmo,
  });

  const handleChangeAmmo = (action: 1 | -1 | -10 | 'reload') => {
    if (!selectedCharacterId || !ownedItemId) return;
    mutate({ characterId: selectedCharacterId, ownedItemId, action });
  };

  // BackpackScreen shows the loading and error states of the same query.
  if (!ownedItems) return null;

  const ownedItem = ownedItems.find(({ id }) => id === ownedItemId);
  if (!ownedItem) return <Navigate to="/backpack" replace />;

  const { item, ammo } = ownedItem;

  return (
    <ItemCard
      item={item}
      onClose={() => navigate({ to: '/backpack', replace: true })}
      className="fixed inset-x-0 bottom-0 z-60"
    >
      {waitsForInstall(ownedItem) && (
        <div className="p-3 bg-surface-well text-primary font-sans text-body">
          <span>
            <span className="font-sans text-body-strong">Czeka na montaż.</span>{' '}
            Jeszcze nie działa. Montaż potwierdzi MG.
          </span>
        </div>
      )}

      {item.magazineSize !== null && ammo !== null && (
        <>
          {isError && (
            <Notice className="-mx-4">
              Nie zapisano. Spróbuj jeszcze raz.
            </Notice>
          )}
          <div className="flex items-center justify-between gap-3">
            <Stat
              size="xl"
              label="Naboje"
              value={`${ammo}/${item.magazineSize}`}
            />
            <div className="flex gap-1">
              {item.magazineSize >= 20 && (
                <Button
                  variant="dark"
                  size="icon"
                  disabled={ammo < 10 || isPending}
                  onClick={() => handleChangeAmmo(-10)}
                >
                  -10
                </Button>
              )}
              <Button
                variant="dark"
                size="icon"
                disabled={ammo === 0 || isPending}
                onClick={() => handleChangeAmmo(-1)}
              >
                -1
              </Button>
              <Button
                variant="dark"
                size="icon"
                disabled={ammo === item.magazineSize || isPending}
                onClick={() => handleChangeAmmo(1)}
              >
                +1
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline-dark"
              disabled={isPending || ammo === item.magazineSize}
              onClick={() => handleChangeAmmo('reload')}
            >
              Przeładuj
            </Button>
            <Button variant="outline-dark" disabled>
              Schowaj
            </Button>
          </div>
        </>
      )}
    </ItemCard>
  );
};
