import { createQueryKeys } from '@lukemorales/query-key-factory';
import type {
  CharacterDetails,
  CharacterSummary,
  OwnedItem,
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
  delta: 1 | -1;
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
};
