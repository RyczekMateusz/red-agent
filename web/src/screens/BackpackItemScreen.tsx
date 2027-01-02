import { useMutation, useQuery } from '@tanstack/react-query';
import { Navigate, useNavigate, useParams } from '@tanstack/react-router';
import { ItemCard } from '../components/ItemCard';
import { ItemNote } from '../components/ItemNote';
import { characterMutations, characterQuery } from '../queries/characters';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { Stat } from '../components/Stat';
import { Button } from '../components/Button';
import { Notice } from '../components/Notice';
import { canPlayerEquip, waitsForInstall } from '../lib/cyberware';

export const BackpackItemScreen = () => {
  const navigate = useNavigate();
  const { ownedItemId } = useParams({
    from: '/_player/_tabs/backpack/$ownedItemId',
  });
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: ownedItems } = useQuery({
    ...characterQuery.getById(selectedCharacterId!)._ctx.items,
  });

  const {
    mutate,
    isPending,
    isError,
    reset: resetAmmo,
  } = useMutation({
    ...characterMutations.changeAmmo,
  });
  const {
    mutate: updateItemMutate,
    isPending: itemUpdateIsPending,
    isError: itemUpdateIsError,
    reset: resetItemUpdate,
  } = useMutation({
    ...characterMutations.updateOwnedItem,
  });
  const {
    mutate: changeQuantityMutate,
    isPending: itemQuantityIsPending,
    isError: itemQuantityIsError,
  } = useMutation({
    ...characterMutations.changeQuantity,
  });

  // BackpackScreen shows the loading and error states of the same query.
  if (!ownedItems) return null;

  const ownedItem = ownedItems.find(({ id }) => id === ownedItemId);
  if (!ownedItem) return <Navigate to="/backpack" replace />;

  const { item, ammo } = ownedItem;

  const handleChangeAmmo = (action: 1 | -1 | -10 | 'reload') => {
    if (!selectedCharacterId || !ownedItemId) return;
    // Both writes share one Notice, so a new write clears the other's error.
    resetItemUpdate();
    mutate({ characterId: selectedCharacterId, ownedItemId, action });
  };

  const handleEquipChange = () => {
    if (!selectedCharacterId || !ownedItemId) return;
    resetAmmo();
    updateItemMutate({
      characterId: selectedCharacterId,
      ownedItemId,
      body: { equipped: !ownedItem.equipped },
    });
  };

  const handleQuantityChange = (delta: 1 | -1) => {
    if (!selectedCharacterId || !ownedItemId) return;
    changeQuantityMutate({
      characterId: selectedCharacterId,
      ownedItemId,
      delta,
    });
  };

  const isGun =
    item.magazineSize !== null &&
    ammo !== null &&
    (item.kind === 'WEAPON' || item.kind === 'CYBERWARE');

  const isAmmoOrGear = item.kind === 'AMMO' || item.kind === 'GEAR';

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
      {(isError || itemUpdateIsError || itemQuantityIsError) && (
        <Notice className="-mx-4">Nie zapisano. Spróbuj jeszcze raz.</Notice>
      )}

      {isGun && (
        <div className="flex items-center justify-between gap-3">
          <Stat
            size="xl"
            label="Naboje"
            value={`${ammo}/${item.magazineSize}`}
          />
          <div className="flex gap-1">
            {item.magazineSize! >= 20 && (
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
      )}

      <ItemNote characterId={selectedCharacterId!} ownedItem={ownedItem} />

      {(isGun || canPlayerEquip(item)) && (
        <div className="flex gap-3">
          {isGun && (
            <Button
              variant="outline-dark"
              disabled={isPending || ammo === item.magazineSize}
              onClick={() => handleChangeAmmo('reload')}
              className="flex-1"
            >
              Przeładuj
            </Button>
          )}
          {canPlayerEquip(item) && (
            <Button
              variant={ownedItem.equipped ? 'outline-dark' : 'dark'}
              onClick={() => handleEquipChange()}
              loading={itemUpdateIsPending}
              className="flex-1"
            >
              {ownedItem.equipped ? 'Przestań używać' : 'Używaj'}
            </Button>
          )}
        </div>
      )}

      {isAmmoOrGear && (
        <div className="flex items-center justify-between gap-3">
          <Stat size="xl" label="Sztuk" value={ownedItem.quantity} />
          <div className="flex gap-1">
            <Button
              variant="dark"
              size="icon"
              onClick={() => handleQuantityChange(-1)}
              disabled={itemQuantityIsPending}
            >
              -1
            </Button>
            <Button
              variant="dark"
              size="icon"
              onClick={() => handleQuantityChange(1)}
              disabled={itemQuantityIsPending}
            >
              +1
            </Button>
          </div>
        </div>
      )}
    </ItemCard>
  );
};
