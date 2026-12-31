import { useMutation } from '@tanstack/react-query';
import { apiSend } from '../lib/api';
import type { CharacterDetails } from '../lib/api-schema';
import { queryClient } from '../lib/queryClient';
import { characterQuery } from '../queries/characters';

export const useDamageOrHeal = (
  characterId: number,
  action: 'damage' | 'heal',
) => {
  return useMutation({
    mutationFn: (amount: number) =>
      apiSend<CharacterDetails>(
        'POST',
        `/api/characters/${characterId}/${action}`,
        { amount },
      ),
    // The response has the same shape as the character details query.
    onSuccess: (character) => {
      queryClient.setQueryData(
        characterQuery.getById(characterId).queryKey,
        character,
      );
    },
  });
};
