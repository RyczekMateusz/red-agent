import { createQueryKeys } from '@lukemorales/query-key-factory';
import type { CharacterDetails, CharacterSummary } from '../lib/api-schema';
import { apiGet } from '../lib/api';

export const characterQuery = createQueryKeys('character', {
  list: {
    queryKey: null,
    queryFn: () => apiGet<CharacterSummary[]>('/api/characters'),
  },
  getById: (id: number) => ({
    queryKey: [id],
    queryFn: () => apiGet<CharacterDetails>(`/api/characters/${id}`),
  }),
});
