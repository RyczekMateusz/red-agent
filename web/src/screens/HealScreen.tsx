import { useNavigate } from '@tanstack/react-router';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { useQuery } from '@tanstack/react-query';
import { characterQuery } from '../queries/characters';
import { previewHeal } from '../lib/hp';
import { useDamageOrHeal } from '../hooks/useHpChange';
import { HpChangeForm } from '../components/HpChangeForm';

export const HealScreen = () => {
  const navigate = useNavigate();
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: characterData } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
    enabled: false,
  });
  const { mutate, isPending, isError } = useDamageOrHeal(
    selectedCharacterId!,
    'heal',
  );

  const { hp, maxHp } = characterData!;

  return (
    <HpChangeForm
      key={hp}
      character={characterData!}
      title="Leczenie"
      inputLabel="Ile HP wraca"
      submitLabel={(amount) => (amount ? `Dodaj ${amount} HP` : 'Dodaj HP')}
      preview={(amount) => previewHeal({ hp, maxHp, amount })}
      onSubmit={(amount) =>
        mutate(amount, {
          onSuccess: () => navigate({ to: '/character', replace: true }),
        })
      }
      onBack={() => navigate({ to: '/character' })}
      pending={isPending}
      isError={isError}
      hint={
        hp === 0 && (
          <>
            <span className="text-body-lg-strong">Stabilizacja daje 1 HP</span>{' '}
            i minutę bez przytomności
          </>
        )
      }
    />
  );
};
