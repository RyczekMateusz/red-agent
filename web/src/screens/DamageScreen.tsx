import { useNavigate } from '@tanstack/react-router';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { useQuery } from '@tanstack/react-query';
import { characterQuery } from '../queries/characters';
import { previewDamage } from '../lib/hp';
import { useDamageOrHeal } from '../hooks/useHpChange';
import { HpChangeForm } from '../components/HpChangeForm';

export const DamageScreen = () => {
  const navigate = useNavigate();
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: characterData } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
    enabled: false,
  });
  const { mutate, isPending } = useDamageOrHeal(selectedCharacterId!, 'damage');

  const { hp, maxHp } = characterData!;

  return (
    <HpChangeForm
      key={hp}
      character={characterData!}
      title="Obrażenia"
      inputLabel="Po odjęciu pancerza"
      submitLabel={(amount) => (amount ? `Odejmij ${amount} HP` : 'Odejmij HP')}
      preview={(amount) => previewDamage({ hp, maxHp, amount })}
      onSubmit={(amount) =>
        mutate(amount, {
          onSuccess: () => navigate({ to: '/character', replace: true }),
        })
      }
      onBack={() => navigate({ to: '/character' })}
      pending={isPending}
    />
  );
};
