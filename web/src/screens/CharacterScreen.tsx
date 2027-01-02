import { useNavigate } from '@tanstack/react-router';
import { AppHeader } from '../components/AppHeader';
import { useMutation, useQuery } from '@tanstack/react-query';
import { characterMutations, characterQuery } from '../queries/characters';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { HpSummary } from '../components/HpSummary';
import { Counter } from '../components/Counter';
import { Button } from '../components/Button';
import { WarningIcon } from '../components/icons';

export const CharacterScreen = () => {
  const navigate = useNavigate();
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: characterData } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
    enabled: false,
  });

  const { mutate, isPending } = useMutation({
    ...characterMutations.updateCounter,
  });

  const counters = [
    {
      counterName: 'headArmor',
      label: 'Pancerz: głowa',
      value: characterData?.headArmor || 0,
      maxValue: characterData?.maxHeadArmor || 0,
    },
    {
      counterName: 'bodyArmor',
      label: 'Pancerz: ciało',
      value: characterData?.bodyArmor || 0,
      maxValue: characterData?.maxBodyArmor || 0,
    },
    {
      counterName: 'luck',
      label: 'Szczęście',
      value: characterData?.luck || 0,
      maxValue: characterData?.maxLuck || 0,
    },
    {
      counterName: 'humanity',
      label: 'Człowieczeństwo',
      value: characterData?.humanity || 0,
      maxValue: characterData?.maxHumanity || 0,
      minValue: -50,
    },
  ] as const;

  const updateCounterFn = (
    counter: 'headArmor' | 'bodyArmor' | 'luck' | 'humanity',
    delta: 1 | -1,
  ) => mutate({ counter, id: characterData!.id, delta });

  return (
    <div className="flex flex-col h-full">
      <AppHeader
        title={characterData!.name}
        onBack={() => navigate({ to: '/' })}
      />
      {characterData!.humanity < 0 && (
        <div
          role="alert"
          className="min-h-14 px-4 py-2 flex shrink-0 items-center gap-3 bg-warning text-on-paper"
        >
          <WarningIcon className="shrink-0" />
          <p className="flex-1 min-w-0 font-sans text-body">
            Człowieczeństwo spadło poniżej 0. Postać przejmuje MG.
          </p>
        </div>
      )}
      <div className="p-4 bg-surface-well">
        <HpSummary character={characterData!} size="md" />
      </div>

      <div className="flex-1 p-1 grid grid-cols-2 grid-rows-2 gap-1">
        {counters.map(({ counterName, ...rest }, index) => (
          <Counter
            key={index}
            {...rest}
            pending={isPending}
            onDecrement={() => updateCounterFn(counterName, -1)}
            onIncrement={() => updateCounterFn(counterName, 1)}
          />
        ))}
      </div>

      <div className="px-1 pb-3 flex gap-1">
        <Button
          variant="secondary"
          size="lg"
          className="flex-1"
          onClick={() => navigate({ to: '/character/heal' })}
        >
          Leczenie
        </Button>
        <Button
          size="lg"
          className="flex-[1.6_1_0]"
          onClick={() => navigate({ to: '/character/damage' })}
        >
          Obrażenia
        </Button>
      </div>
    </div>
  );
};
