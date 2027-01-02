import { createQueryKeys } from '@lukemorales/query-key-factory';
import type {
  AmmoChange,
  CharacterDetails,
  CharacterSummary,
  CounterChange,
  OwnedItem,
  QuantityChange,
  UpdateOwnedItem,
} from '../lib/api-schema';
import { apiGet, apiSend } from '../lib/api';
import { queryClient } from '../lib/queryClient';

export const characterQuery = createQueryKeys('character', {
  list: {
    queryKey: null,
    queryFn: () => apiGet<CharacterSummary[]>('/api/characters'),
  },
  getById: (id: number) => ({
    queryKey: [id],
    queryFn: () => apiGet<CharacterDetails>(`/api/characters/${id}`),
    contextQueries: {
      items: {
        queryKey: null,
        queryFn: () => apiGet<OwnedItem[]>(`/api/characters/${id}/items`),
      },
    },
  }),
});

type UpdateCounterVariables = {
  id: number;
  counter: 'headArmor' | 'bodyArmor' | 'luck' | 'humanity';
} & CounterChange;

type ChangeAmmoVar = {
  characterId: number;
  ownedItemId: number;
  action: AmmoChange['delta'] | 'reload';
};

type ChangeQuantityVar = {
  characterId: number;
  ownedItemId: number;
} & QuantityChange;

type UpdateOwnedItemVariables = {
  characterId: number;
  ownedItemId: number;
  body: UpdateOwnedItem;
};

export const characterMutations = {
  updateCounter: {
    mutationKey: ['updateCounter'],
    mutationFn: ({ id, counter, delta }: UpdateCounterVariables) =>
      apiSend<CharacterDetails>(
        'POST',
        `/api/characters/${id}/counters/${counter}`,
        { delta },
      ),
    onSettled: (
      _data: unknown,
      _error: unknown,
      { id }: UpdateCounterVariables,
    ) =>
      queryClient.invalidateQueries({
        queryKey: characterQuery.getById(id).queryKey,
      }),
  },

  changeAmmo: {
    mutationKey: ['changeAmmo'],
    mutationFn: ({ characterId, ownedItemId, action }: ChangeAmmoVar) =>
      apiSend<OwnedItem>(
        'POST',
        action === 'reload'
          ? `/api/characters/${characterId}/items/${ownedItemId}/reload`
          : `/api/characters/${characterId}/items/${ownedItemId}/ammo`,
        action !== 'reload' ? { delta: action } : undefined,
      ),
    onSettled: (
      _data: unknown,
      _error: unknown,
      { characterId }: ChangeAmmoVar,
    ) =>
      queryClient.invalidateQueries({
        queryKey: characterQuery.getById(characterId)._ctx.items.queryKey,
      }),
  },

  updateOwnedItem: {
    mutationKey: ['updateOwnedItem'],
    mutationFn: ({
      characterId,
      ownedItemId,
      body,
    }: UpdateOwnedItemVariables) =>
      apiSend<OwnedItem>(
        'PATCH',
        `/api/characters/${characterId}/items/${ownedItemId}`,
        body,
      ),
    onSettled: (
      _data: unknown,
      _error: unknown,
      { characterId }: UpdateOwnedItemVariables,
    ) =>
      queryClient.invalidateQueries({
        queryKey: characterQuery.getById(characterId)._ctx.items.queryKey,
      }),
  },

  changeQuantity: {
    mutationKey: ['changeQuantity'],
    mutationFn: ({ characterId, ownedItemId, delta }: ChangeQuantityVar) =>
      apiSend<OwnedItem>(
        'POST',
        `/api/characters/${characterId}/items/${ownedItemId}/quantity`,
        { delta },
      ),
    onSettled: (
      _data: unknown,
      _error: unknown,
      { characterId }: ChangeQuantityVar,
    ) =>
      queryClient.invalidateQueries({
        queryKey: characterQuery.getById(characterId)._ctx.items.queryKey,
      }),
  },
};
