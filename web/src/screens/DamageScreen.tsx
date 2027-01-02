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
  const { mutate, isPending, isError } = useDamageOrHeal(
    selectedCharacterId!,
    'damage',
  );

  const { hp, maxHp } = characterData!;

  const getSubmitLabel = (amount: number) => {
    if (hp === 0) return 'Zapisz trafienie';
    return amount ? `Odejmij ${amount} HP` : 'Odejmij HP';
  };

  return (
    <HpChangeForm
      key={hp}
      character={characterData!}
      title="Obrażenia"
      inputLabel="Po odjęciu pancerza"
      submitLabel={getSubmitLabel}
      preview={(amount) => previewDamage({ hp, maxHp, amount })}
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
            <span className="text-body-lg-strong text-warning">
              Rana Krytyczna
            </span>
            , +1 do Testu Przeżywalności
          </>
        )
      }
    />
  );
};
